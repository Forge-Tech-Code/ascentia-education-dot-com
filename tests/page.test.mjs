// Checks specific to the Ascentia site, most of them rules from CLAUDE.md.
import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
import { site, DIST, loadPage, pageUrl, textOf, cssFiles, serveDist } from './lib.mjs'
import { site as siteInfo } from '../src/siteInfo.js'
import en from '../src/i18n/en.js'
import hr from '../src/i18n/hr.js'
import { LANGS, localePath, localeTag } from '../src/i18n/locales.js'

const pages = site.pages.map((p) => ({ ...p, ...loadPage(p.path) }))

describe('page: Ascentia', () => {
  test('P01 no root-relative paths, which break under the github.io sub-path', () => {
    for (const { path, html } of pages) assert.doesNotMatch(html, /\s(?:href|src|srcset)="\/(?!\/)/, path)
  })

  test('P02 both languages list each other in hreflang, with Croatian as the default', () => {
    const want = { ...Object.fromEntries(LANGS.map((l) => [localeTag[l], pageUrl(localePath[l])])), 'x-default': pageUrl('/') }
    for (const { path: p, document } of pages) {
      const got = Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]))
      assert.deepEqual(got, want, p)
    }
  })

  test('P05 the phone and email links use the details in siteInfo.js', () => {
    for (const { path: p, document } of pages) {
      for (const [scheme, want] of [['tel:', siteInfo.phoneHref], ['mailto:', siteInfo.emailHref]]) {
        const links = [...document.querySelectorAll(`a[href^="${scheme}"]`)]
        assert.ok(links.length > 0, `${p} has no ${scheme} link`)
        for (const a of links) assert.equal(a.getAttribute('href'), want)
      }
    }
  })

  test('P06 the Croatian letters have their font', () => {
    const css = cssFiles().map((f) => readFileSync(f, 'utf8')).join('')
    const faces = [...css.matchAll(/@font-face\{[^}]*\}/g)].map((m) => m[0])
    for (const family of ['Fredoka', 'Poppins']) {
      assert.ok(faces.some((f) => f.includes(family) && /latin-ext/.test(f)), `no latin-ext ${family}: č ć š ž đ would fall back`)
    }
  })
})

// NN 132/2026 says what the list holds, in which order, and what the file is called.
describe('page: Ascentia price list', () => {
  const xml = readFileSync(path.join(DIST, 'cjenik/cjenik.xml'), 'utf8')
  const services = [...xml.matchAll(/<usluga>([\s\S]*?)<\/usluga>/g)].map((m) =>
    [...m[1].matchAll(/<(\w+)(?: valuta="EUR")?>([^<]*)<\/\1>/g)].map((f) => [f[1], f[2]]))

  test('P07 every service has the prescribed fields, in the prescribed order', () => {
    assert.ok(services.length > 0, 'the price list is empty')
    for (const fields of services) {
      const name = fields[0]?.[1]
      assert.deepEqual(fields.map(([tag]) => tag), ['naziv', 'maloprodajna_cijena', 'poseban_oblik_prodaje', 'bazna_cijena'], name)
      const [, [, price], [, special], [, base]] = fields
      assert.ok(name.trim())
      for (const amount of [price, base]) assert.match(amount, /^\d+\.\d{2}$/, name)
      assert.match(special, /^(da|ne)$/, name)
    }
  })

  test('P08 every page links it at its fixed URL, under the prescribed file name', () => {
    assert.match(siteInfo.priceListName, /^\d{8,11}_.+_USLUGE_\d+_\d{8}_\d{4}\.xml$/)
    for (const { path: p, document } of pages) {
      const link = document.querySelector('footer a[href$="cjenik/cjenik.xml"]')
      assert.equal(link?.getAttribute('download'), siteInfo.priceListName, p)
    }
  })

  test('P09 the course on the page costs what the list says: the monthly price for its length, plus the fee', () => {
    const listed = (name) => Number(services.find((f) => f[0][1] === name)?.[1][1])
    const monthly = listed('Hrvatski jezik za odrasle (mjesečno)')
    const fee = listed('Upisnina – Hrvatski jezik za odrasle (A1) (jednokratno)')
    for (const dictionary of [en, hr]) {
      const [months, price, upfront] = dictionary.adults.course.facts.map(([, v]) => Number(v.replace(/[^\d.]/g, '')))
      assert.equal(price, months * monthly)
      assert.equal(upfront, fee)
    }
  })
})

describe('page: Ascentia in the browser', () => {
  let server
  let browser
  before(async () => {
    server = await serveDist()
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  })
  after(async () => {
    await browser?.close()
    await server?.close()
  })

  /** A fresh visitor. `outside` collects every request to another origin; all are blocked. */
  async function visit(urlPath, options = {}) {
    const context = await browser.newContext(options)
    const page = await context.newPage()
    const outside = []
    await page.route('**/*', (route) => {
      if (route.request().url().startsWith(server.origin)) return route.continue()
      outside.push(route.request().url())
      return route.abort()
    })
    await page.goto(server.origin + urlPath, { waitUntil: 'networkidle' })
    return { page, context, outside }
  }

  test('P03 nothing is loaded from another origin', async () => {
    for (const { path } of pages) {
      const { context, outside } = await visit(path)
      await context.close()
      assert.deepEqual(outside, [], path)
    }
  })

  test('P04 every page survives hydration under the github.io sub-path', async () => {
    for (const { path } of pages) {
      const context = await browser.newContext()
      const page = await context.newPage()
      const bad = []
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== server.origin) return route.abort()
        if (!url.pathname.startsWith(site.subPath)) { bad.push(url.pathname); return route.abort() }
        const response = await route.fetch({ url: server.origin + url.pathname.slice(site.subPath.length - 1) })
        if (!response.ok()) bad.push(url.pathname)
        return route.fulfill({ response })
      })
      await page.goto(server.origin + site.subPath + path.slice(1), { waitUntil: 'networkidle' })
      const h1 = await page.locator('h1').allTextContents()
      await context.close()
      assert.deepEqual(bad, [], `${path}: requests outside the sub-path, or missing`)
      assert.deepEqual(h1, [textOf(loadPage(path).document.querySelector('h1'))], `${path} was replaced on hydration`)
    }
  })

  test('P11 the switcher takes you to the other language and back, at phone width', async () => {
    const { page, context } = await visit('/', { viewport: { width: 320, height: 800 } })
    await Promise.all([page.waitForURL('**/en/'), page.locator('header a[hreflang="en"]').click()])
    assert.equal(await page.getAttribute('html', 'lang'), 'en')
    await Promise.all([page.waitForURL((u) => u.pathname === '/'), page.locator('header a[hreflang="hr"]').click()])
    assert.equal(await page.getAttribute('html', 'lang'), 'hr')
    await context.close()
  })

  test('P12 a development area opens to show its text', async () => {
    const { page, context } = await visit('/')
    const area = page.locator('details').first()
    await area.locator('p').waitFor({ state: 'hidden' })
    await area.locator('summary').click()
    await area.locator('p').waitFor({ state: 'visible' })
    await context.close()
  })
})
