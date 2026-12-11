// Renders the social-media posts in marketing/ — 10 for Instagram (1080×1350)
// and 10 for Facebook (1080×1080), each in Croatian and English — and writes
// captions.md next to them.
//
//   npm run marketing
//
// Every word on a post comes from src/i18n/hr.js and en.js, i.e. from the
// client's own text (see CLAUDE.md → "What's real, what's a draft"). Pick
// posts by pointing at dictionary keys; do not type new copy in here.
//
// Needs google-chrome on PATH (headless screenshots). No npm dependencies.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import hr from '../src/i18n/hr.js'
import en from '../src/i18n/en.js'
import { site } from '../src/siteInfo.js'

const here = dirname(fileURLToPath(import.meta.url))
const pub = join(here, '..', 'public')
const dicts = { hr, en }
const domain = site.url.replace(/^https?:\/\/|\/$/g, '')

// Fonts and images are inlined so the page renders from file:// with no server.
const dataUri = (file, mime) => `data:${mime};base64,${readFileSync(join(pub, file)).toString('base64')}`
const font = (family, weight, file) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url(${dataUri(`fonts/${file}`, 'font/woff2')}) format('woff2')}`
const fonts = [
  font('Fredoka', '300 700', 'fredoka-latin.woff2'),
  font('Fredoka', '300 700', 'fredoka-latin-ext.woff2'),
  font('Poppins', 400, 'poppins-400-latin.woff2'),
  font('Poppins', 400, 'poppins-400-latin-ext.woff2'),
  font('Poppins', 600, 'poppins-600-latin.woff2'),
  font('Poppins', 600, 'poppins-600-latin-ext.woff2'),
].join('\n')
const img = {
  wordmark: dataUri('images/ascentia-wordmark.webp', 'image/webp'),
  puzzle: dataUri('images/puzzle-1100.webp', 'image/webp'),
  portrait: dataUri('images/portrait-1100.webp', 'image/webp'),
}

const C = {
  peach: '#F7D2BF', sage: '#A9C9A2', sageDeep: '#478244', teal: '#1C84A4', tealDeep: '#0F5F78',
  mauve: '#B88CA0', mauveDeep: '#9A6480', sun: '#F4C442', sunDeep: '#A47000', cream: '#FFF8F2', ink: '#23343B',
}
const sloganColours = [C.sageDeep, C.mauveDeep, C.teal, C.sunDeep, C.sageDeep, C.teal]

// Same path as src/components/PuzzlePiece.jsx and public/favicon.svg.
const piece = (colour, style) =>
  `<svg viewBox="12 12 44 44" style="position:absolute;${style}" fill="${colour}"><path d="M16 22h11.2a6.2 6.2 0 1 1 9.6 0H48v11.2a6.2 6.2 0 1 0 0 9.6V52H36.8a6.2 6.2 0 1 0-9.6 0H16V42.8a6.2 6.2 0 1 1 0-9.6z"/></svg>`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const bullets = (items, size) =>
  `<ul class="bullets" style="font-size:${size}px">${items.map((i) => `<li><span></span>${esc(i)}</li>`).join('')}</ul>`

// ── Layouts. Each returns the inner HTML of a post. ─────────────────────────
const layouts = {
  slogan: (p) => `
    <div class="photo" style="height:${p.square ? 470 : 640}px">${`<img src="${img.puzzle}" style="object-position:center 60%">`}</div>
    <p class="slogan">${p.slogan.map((w, i) => `<span style="color:${sloganColours[i % 6]}">${esc(w)}</span>`).join(' ')}</p>
    <p class="lead">${esc(p.lead)}</p>`,

  badge: (p) => `
    <div class="center">
      <p class="badge">${esc(p.badge)}</p>
      <h1 class="huge">${esc(p.title)}</h1>
      <p class="lead big">${esc(p.body)}</p>
    </div>`,

  quote: (p) => `
    <p class="kicker">${esc(p.kicker)}</p>
    <div class="row">
      <div class="photo portrait"><img src="${img.portrait}"></div>
      <blockquote style="font-size:${p.size ?? 40}px">“${esc(p.text)}”</blockquote>
    </div>`,

  list: (p) => `
    <p class="kicker">${esc(p.kicker)}</p>
    <h1 class="title">${esc(p.title)}</h1>
    <div class="card grow" style="justify-content:flex-start">
      ${p.intro ? `<p class="intro">${esc(p.intro)}</p>` : ''}
      ${bullets(p.items, p.size ?? (p.square ? 34 : 42))}
    </div>`,

  services: (p) => `
    <p class="kicker">${esc(p.kicker)}</p>
    <h1 class="title">${esc(p.title)}</h1>
    <div class="grid">${p.items
      .map((s, i) => `<div class="card mini"><span class="bar" style="background:${[C.mauve, C.sun, C.teal, C.sageDeep][i]}"></span><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></div>`)
      .join('')}</div>`,

  text: (p) => `
    <p class="kicker">${esc(p.kicker)}</p>
    <div class="card grow">
      <span class="bar" style="background:${p.accent ?? C.sun}"></span>
      <h1 class="title">${esc(p.title)}</h1>
      <p class="body" style="font-size:${p.size ?? 40}px">${esc(p.body)}</p>
      ${p.chips ? `<div class="chips">${p.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
    </div>`,

  course: (p) => `
    <div class="center">
      <h1 class="closing">${esc(p.title)}</h1>
      ${p.start ? `<p class="badge" style="margin-top:34px">${esc(p.start)}</p>` : ''}
      <div class="facts">${p.facts.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>
      <p class="note">${esc(p.note)}</p>
      <p class="enquire">${esc(p.enquire)} <b>${esc(site.email)}</b></p>
    </div>`,

  coursePhoto: (p) => `
    <div class="photo" style="height:${p.square ? 400 : 560}px"><img src="${img.puzzle}" style="object-position:center 60%"></div>
    ${p.start ? `<p class="badge" style="align-self:flex-start;font-size:30px">${esc(p.start)}</p>` : ''}
    <h1 class="title">${esc(p.title)}</h1>
    <p class="lead">${p.facts.map(([k, v]) => `<span style="white-space:nowrap">${esc(k)}: <b style="color:${C.tealDeep}">${esc(v)}</b></span>`).join(' · ')}</p>
    <p class="enquire" style="margin:0">${esc(p.note)} ${esc(p.enquire)} <b>${esc(site.email)}</b></p>`,

  courseSunny: (p) => `
    <div class="center" style="align-items:flex-start;text-align:left">
      <p class="mega">${esc(p.level)}</p>
      <h1 class="closing" style="max-width:none">${esc(p.title)}</h1>
      ${p.start ? `<p class="kicker" style="margin-top:22px;font-size:28px">${esc(p.start)}</p>` : ''}
      <div class="card" style="margin-top:36px;width:100%;padding:36px 48px">${bullets(p.facts.map(([k, v]) => `${k}: ${v}`), p.square ? 34 : 40)}</div>
      <p class="enquire">${esc(p.enquire)} <b>${esc(site.email)}</b></p>
    </div>`,

  courseWords: (p) => `
    <div class="center" style="align-items:flex-start;text-align:left">
      ${p.start ? `<p class="badge" style="font-size:30px">${esc(p.start)}</p>` : `<p class="badge" style="font-size:30px">${esc(p.level)}</p>`}
      <p class="slogan" style="margin-top:30px">${p.title.split(' ').map((w, i) => `<span style="color:${sloganColours[i % 6]}">${esc(w)}</span>`).join(' ')}</p>
      <div class="chips" style="margin-top:40px">${p.facts.map(([k, v]) => `<span style="background:${C.cream}">${esc(k)}: <b>${esc(v)}</b></span>`).join('')}</div>
      <p class="note">${esc(p.note)}</p>
      <p class="enquire">${esc(p.enquire)} <b>${esc(site.email)}</b></p>
    </div>`,

  closing: (p) => `
    <div class="center">
      <h1 class="closing">${esc(p.line)}</h1>
      <div class="contact">
        <p>${esc(site.phone)}</p>
        <p>${esc(site.email)}</p>
        <p>${esc(`${site.street}, ${site.town}`)}</p>
      </div>
    </div>`,
}

// ── The posts. `pick(t)` returns the fields for one language. ──────────────
const step = (i, accent, size) => (t) => ({
  kicker: t.method.heading, title: t.method.steps[i].title, body: t.method.steps[i].body,
  chips: t.method.steps[i].list.length ? t.method.steps[i].list : undefined, accent, size,
})
const learningItem = (id) => (t) => ({
  kicker: t.learning.heading, title: t.learning.items[id].title, intro: t.learning.items[id].intro, items: t.learning.items[id].points,
})

const posts = {
  instagram: [
    { layout: 'slogan', bg: 'peach', pick: (t) => ({ slogan: t.hero.slogan, lead: t.hero.lead }) },
    { layout: 'badge', bg: 'sage', pick: (t) => t.programmes.early, extra: (t) => t.programmes.sub },
    { layout: 'quote', bg: 'peach', pick: (t) => ({ kicker: t.about.heading, text: t.about.paragraphs[4], size: 50 }), extra: (t) => t.about.paragraphs.join('\n\n') },
    { layout: 'services', bg: 'sage', pick: (t) => ({ kicker: t.programmes.sub, title: t.programmes.heading, items: t.programmes.services }) },
    { layout: 'list', bg: 'peach', pick: learningItem('literacy') },
    { layout: 'list', bg: 'sage', pick: learningItem('empathy') },
    { layout: 'text', bg: 'peach', pick: step(0, C.mauve, 42) },
    { layout: 'text', bg: 'sage', pick: step(4, C.sun, 46) },
    { layout: 'text', bg: 'peach', pick: step(5, C.sageDeep, 54) },
    { layout: 'closing', bg: 'sage', pick: (t) => ({ line: t.method.closing }) },
  ],
  facebook: [
    { layout: 'text', bg: 'peach', pick: (t) => ({ kicker: t.site.location, title: t.centre.heading, body: t.centre.paragraphs[0], accent: C.teal, size: 40 }), extra: (t) => t.centre.paragraphs.join('\n\n') },
    { layout: 'quote', bg: 'sage', pick: (t) => ({ kicker: t.about.heading, text: t.about.paragraphs[3], size: 34 }), extra: (t) => t.about.paragraphs.slice(1, 4).join('\n\n') },
    { layout: 'list', bg: 'peach', pick: (t) => ({ kicker: t.centre.heading, title: t.centre.valuesIntro, items: t.centre.values, size: 27 }) },
    { layout: 'list', bg: 'sage', pick: (t) => ({ kicker: t.development.heading, title: t.development.intro.replace(/[:.]$/, ''), items: t.development.areas.map((a) => a.title), size: 30 }) },
    { layout: 'text', bg: 'peach', pick: (t) => ({ kicker: t.development.heading, title: t.development.areas[3].title, body: t.development.areas[3].body, accent: C.mauve, size: 46 }) },
    { layout: 'text', bg: 'sage', pick: step(3, C.teal, 42) },
    { layout: 'text', bg: 'peach', pick: step(1, C.sun, 46) },
    { layout: 'text', bg: 'sage', pick: step(2, C.mauve, 46) },
    { layout: 'text', bg: 'peach', pick: step(6, C.sageDeep, 40) },
    { layout: 'closing', bg: 'sage', pick: (t) => ({ line: t.programmes.sub }), extra: (t) => t.programmes.services.map((s) => `• ${s.title} — ${s.body}`).join('\n') },
  ],
}

// The A1 course announcements. Each ad is in the language its audience
// already speaks, for the language they are learning: Croatian classes are
// advertised in English, English classes in Croatian. The English ad is the
// site's own course card (en.js adults.course). The English course for adults has no date
// yet (client, 2026-12-06), so its ad carries none; its Croatian is our draft.
const course = {
  en: { ...en.adults.course, level: 'A1', start: en.adults.course.badge, enquire: `${en.adults.course.enquire}:` },
  hr: {
    level: 'A1', title: 'Engleski jezik za odrasle',
    facts: [['Trajanje', '3 mjeseca'], ['Cijena', '300 €'], ['Upisnina', '50 €']],
    note: 'Mala grupa, ograničen broj mjesta!', enquire: 'Prijave i upiti:',
  },
}
// Four designs (client, 2026-12-06), each in both courses and both channels.
const courseDesigns = [
  { dir: '1-cards', layout: 'course', bg: { instagram: 'peach', facebook: 'sage' } },
  { dir: '2-photo', layout: 'coursePhoto', bg: { instagram: 'sage', facebook: 'peach' } },
  { dir: '3-sunny', layout: 'courseSunny', bg: { instagram: 'sun', facebook: 'sun' } },
  { dir: '4-words', layout: 'courseWords', bg: { instagram: 'peach', facebook: 'sage' } },
]

const sizes = { instagram: [1080, 1350], facebook: [1080, 1080] }

const css = (w, h, bg) => `${fonts}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{background:${C[bg]};color:${C.ink};font-family:Poppins,sans-serif;position:relative}
.frame{position:absolute;inset:0;padding:76px 80px 0;display:flex;flex-direction:column;gap:30px}
.content{flex:1;display:flex;flex-direction:column;gap:30px;min-height:0;position:relative;z-index:1}
.foot{height:150px;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:1}
.foot img{height:82px}
.foot span{font-weight:600;font-size:26px;color:${C.tealDeep};letter-spacing:.02em}
.kicker{font-weight:600;font-size:22px;letter-spacing:.18em;text-transform:uppercase;color:#3F5058}
.title{font-family:Fredoka;font-weight:600;font-size:${w === h ? 60 : 72}px;line-height:1.08;color:${C.tealDeep}}
.huge{font-family:Fredoka;font-weight:600;font-size:150px;line-height:1;color:${C.tealDeep};margin-top:28px}
.slogan{font-family:Fredoka;font-weight:600;font-size:${w === h ? 92 : 108}px;line-height:1.02}
.lead{font-size:38px;line-height:1.45;color:#3F5058}.lead.big{font-size:42px;margin-top:28px;max-width:800px}
.center{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.badge{background:${C.sun};border-radius:999px;padding:16px 40px;font-weight:600;font-size:38px}
.photo{border-radius:56px;overflow:hidden;box-shadow:0 32px 60px -26px rgba(35,52,59,.34);flex-shrink:0}
.photo img{width:100%;height:100%;object-fit:cover;display:block}
.row{flex:1;display:flex;gap:44px;align-items:center}
.portrait{width:${w === h ? 380 : 440}px;height:${w === h ? 500 : 720}px}.portrait img{object-position:center 30%}
blockquote{font-family:Fredoka;font-weight:500;line-height:1.3;color:${C.tealDeep};flex:1}
.card{background:${C.cream};border-radius:44px;padding:52px;box-shadow:0 16px 36px -18px rgba(35,52,59,.26)}
.card.grow{flex:1;display:flex;flex-direction:column;gap:24px;justify-content:center}
.bar{display:block;width:96px;height:12px;border-radius:99px}
.intro{font-weight:600;font-size:40px;margin-bottom:10px}
.bullets{list-style:none;display:flex;flex-direction:column;gap:.62em;line-height:1.35}
.bullets li{display:flex;gap:.7em}.bullets li span{width:.42em;height:.42em;border-radius:50%;background:${C.teal};flex-shrink:0;margin-top:.48em}
.body{line-height:1.42}
.chips{display:flex;flex-wrap:wrap;gap:14px;margin-top:8px}.chips span{background:${C.peach};border-radius:99px;padding:12px 26px;font-size:${w === h ? 28 : 34}px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:26px;flex:1}
.card.mini{padding:40px;display:flex;flex-direction:column;gap:18px}
.card.mini h2{font-family:Fredoka;font-weight:600;font-size:50px;line-height:1.1;color:${C.tealDeep}}
.card.mini p{font-size:33px;line-height:1.4}
.closing{font-family:Fredoka;font-weight:600;font-size:${w === h ? 70 : 78}px;line-height:1.15;color:${C.tealDeep};max-width:900px}
.facts{margin-top:44px;display:flex;gap:22px}
.facts div{background:${C.cream};border-radius:36px;padding:30px 34px;min-width:260px;display:flex;flex-direction:column;gap:8px;box-shadow:0 16px 36px -18px rgba(35,52,59,.26)}
.facts b{font-family:Fredoka;font-weight:600;font-size:60px;line-height:1;color:${C.tealDeep}}
.facts span{font-size:26px;color:#3F5058}
.note{margin-top:${w === h ? 34 : 50}px;background:${C.mauveDeep};color:${C.cream};border-radius:99px;padding:16px 40px;font-weight:600;font-size:34px;transform:rotate(-2deg)}
.enquire{margin-top:${w === h ? 30 : 44}px;font-size:32px;line-height:1.4}.enquire b{color:${C.tealDeep}}
.mega{font-family:Fredoka;font-weight:700;font-size:${w === h ? 220 : 280}px;line-height:.9;color:${C.tealDeep}}
.contact{margin-top:56px;background:${C.cream};border-radius:44px;padding:40px 64px;font-weight:600;font-size:34px;line-height:1.7;color:${C.tealDeep}}
`

const decorations = (w, h) =>
  piece(C.mauve, `width:150px;top:-40px;right:-34px;transform:rotate(-14deg);opacity:.9`) +
  piece(C.sun, `width:120px;bottom:120px;left:-46px;transform:rotate(16deg);opacity:.9`)

const page = (channel, post, lang) => {
  const [w, h] = sizes[channel]
  const t = dicts[lang]
  const p = { ...post.pick(t, lang), square: w === h }
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><style>${css(w, h, post.bg)}</style></head><body>
${decorations(w, h)}
<div class="frame"><div class="content">${layouts[post.layout](p)}</div>
<div class="foot"><img src="${img.wordmark}"><span>${domain}</span></div></div>
</body></html>`
}

// ── Captions: the post's own text, plus the fuller passage where there is one.
const captionText = (post, t) => {
  const p = post.pick(t)
  const head = [p.kicker, p.title, p.badge, p.line].filter(Boolean)
  const body = post.extra
    ? [post.extra(t)]
    : [p.slogan?.join(' '), p.lead, p.text, p.body, p.intro, p.items?.map((i) => `• ${i.title ? `${i.title} — ${i.body}` : i}`).join('\n'), p.chips?.map((c) => `• ${c}`).join('\n')]
  return [...head, ...body.filter(Boolean)].join('\n\n')
}
const contactLine = (t) => `${t.contact.phone}: ${site.phone}\n${t.contact.email}: ${site.email}\n${site.url}`
const hashtags = '#AscentiaEducation #Supetar #Brač'

const build = join(here, '.build')
rmSync(build, { recursive: true, force: true })
mkdirSync(build, { recursive: true })
let md = `# Social posts — captions\n\nGenerated by \`npm run marketing\` from src/i18n/*.js. Do not edit by hand.\n`

for (const [channel, list] of Object.entries(posts)) {
  const [w, h] = sizes[channel]
  mkdirSync(join(here, channel), { recursive: true })
  md += `\n## ${channel === 'instagram' ? 'Instagram' : 'Facebook'} (${w}×${h})\n`
  list.forEach((post, i) => {
    const n = String(i + 1).padStart(2, '0')
    md += `\n### ${n}\n`
    for (const lang of ['hr', 'en']) {
      const html = join(build, `${channel}-${n}-${lang}.html`)
      const png = join(here, channel, `${n}-${lang}.png`)
      writeFileSync(html, page(channel, post, lang))
      execFileSync('google-chrome', [
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${html}`,
      ], { stdio: 'ignore' })
      const t = dicts[lang]
      md += `\n**${lang.toUpperCase()}** — \`${channel}/${n}-${lang}.png\`\n\n\`\`\`text\n${captionText(post, t)}\n\n${contactLine(t)}\n\n${hashtags}\n\`\`\`\n`
    }
    console.log(`${channel} ${n}`)
  })
}
writeFileSync(join(here, 'captions.md'), md)

// The A1 course set: every design, in both channels and languages, one folder per design.
const a1 = join(here, 'a1-courses')
const a1Name = { en: 'croatian-for-adults', hr: 'english-for-adults' }
let a1md = `# A1 courses for adults — captions\n\nGenerated by \`npm run marketing\`. Croatian classes are advertised in English, English classes in Croatian. The Croatian is a draft: check it before posting. The caption is the same for all four designs.\n`
for (const d of courseDesigns) {
  mkdirSync(join(a1, d.dir), { recursive: true })
  for (const channel of Object.keys(sizes)) {
    const [w, h] = sizes[channel]
    for (const lang of ['en', 'hr']) {
      const html = join(build, `a1-${d.dir}-${channel}-${lang}.html`)
      const png = join(a1, d.dir, `${a1Name[lang]}-${channel}.png`)
      writeFileSync(html, page(channel, { layout: d.layout, bg: d.bg[channel], pick: (t, l) => course[l] }, lang))
      execFileSync('google-chrome', [
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${html}`,
      ], { stdio: 'ignore' })
    }
  }
}
for (const lang of ['en', 'hr']) {
  const c = course[lang]
  a1md += `\n## ${c.title} (${lang.toUpperCase()}) — \`*/${a1Name[lang]}-instagram.png\`, \`*/${a1Name[lang]}-facebook.png\`\n\n\`\`\`text\n${[c.title, c.start].filter(Boolean).join('\n')}\n\n${c.facts.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${c.enquire} ${site.email}\n${c.note}\n\n${site.url}\n\n${hashtags}\n\`\`\`\n`
}
writeFileSync(join(a1, 'captions.md'), a1md)
console.log('a1-courses')
rmSync(build, { recursive: true, force: true })
