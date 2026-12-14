# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A one-page static site for **Ascentia Education**, an education centre in Supetar on the island of Brač,
Croatia. It is built **twice, once per language** — `/` in Croatian and `/en/` in English — from one set of
components and two dictionaries.

**The client approved this draft and it launched on 2026-11-08**, but the copy, the sections and the look
can still change. Read "What's real, what's a draft" before writing any content.

It is a sibling of `word-and-rijec-dot-com`, `guy-catz-dot-com` and `veli-bol-home` (all under
`~/repositories/f0rg3t3ch@github.com/`) and was ported from the first of those. When something here is
unclear, `word-and-rijec-dot-com` and its `CLAUDE.md` are the reference.

## Commands

```bash
source ~/.nvm/nvm.sh   # a non-interactive shell otherwise finds apt's Node 18
npm install
npm run dev      # Vite dev server, http://localhost:5173
npm run build    # prerender both pages to dist/ via vite-react-ssg
npm test         # checks dist/, so build first
npm run preview  # serve the built dist/
```

`npm run build && npm test` is the gate, and `.github/workflows/ci.yml` runs it on every push. The tests
read the **built** site, so build first. Locally, `CHROMIUM_PATH=/usr/bin/google-chrome npm test` skips the
Playwright browser download. `tests/general.test.mjs`, `browser.test.mjs` and `lib.mjs` are shared with
`../word-and-rijec-dot-com`; `tests/page.test.mjs` holds this site's own rules and `tests/site.config.mjs` its
pages and domain. When a test fails, fix the page, not the test, unless the rule itself changed.

No linter or typechecker. The build prerenders both pages, so a runtime error or a mismatch between the two
dictionaries fails it.

## Stack and layout

React 19, Vite 8 (`base: './'`), `vite-react-ssg`, Tailwind 3, react-router-dom (as a build-time page list
only). No backend, no analytics, no form.

```
index.html              <head>: only what is identical in both languages (charset, viewport, icons, fonts)
src/
  main.jsx              vite-react-ssg entry + runtime basename detection
  routes.jsx            one route per language
  App.jsx               the page: Hero, About, Centre, Programmes, Adults, Development, Learning, Method, Contact, Footer
  siteInfo.js           language-independent facts: name, phone, email, address, canonical origin
  i18n/locales.js       locale table and the relative-path maths
  i18n/hr.js  en.js     every user-visible string
  i18n/index.jsx        <LangProvider>, useLang(), the same-shape assertion
  images.js             asset() / responsivePhoto() — use the bound copies off useLang()
  components/           Navbar, Footer, LangSwitch, Wordmark, PuzzlePiece, Photo, Reveal, Seo, BulletList, SocialLinks
  sections/             Hero, About, Centre, Programmes, Adults, Development, Learning, Method, Contact, PriceList
public/                 fonts, images, icons, og.jpg, robots, sitemap, 404
```

## Two languages

| URL | file | `<html lang>` | dictionary |
| --- | --- | --- | --- |
| `/` | `dist/index.html` | `hr` | `src/i18n/hr.js` |
| `/en/` | `dist/en/index.html` | `en` | `src/i18n/en.js` |

Croatian is the root and `x-default`: the centre serves local families first.

- **The language comes from the route, never from state.** No toggle state, no `localStorage`.
- **No user-visible text in a component.** Put it in both dictionaries under the same key and read it with
  `const { t } = useLang()`. `src/i18n/index.jsx` asserts the two have identical shapes and throws during
  the build, naming the key. The one exception is `hero.slogan` (listed in `FREE_LENGTH`), which is split
  into colour chunks and has five in Croatian to six in English.
- **`<LangSwitch>`** shows both languages, `HR | EN`, with the current one filled. It is in the navbar at
  every width and again in the footer. Its links are plain `<a>`s: changing language loads the other
  document.

### Relative paths — the two traps

`base: './'` lets one build run at a domain root and under `forge-tech-code.github.io/ascentia-education-dot-com/`. It has two
consequences:

1. **Assets from a page one directory down.** `./assets/x` inside `/en/index.html` resolves to
   `/en/assets/x`. The `onPageRendered` hook in `vite.config.js` rewrites what Vite emits; our own
   references go through `asset()` / `responsivePhoto()` **taken off `useLang()`**, and the switcher uses
   `localeHref()`. Never write a root-relative `/en/` or `/images/…`.
2. **The router under a sub-path.** react-router matches the full pathname, and `/ascentia-education-dot-com/` is not a
   route, so without help the prerendered page is replaced by "404 Not Found" on hydration.
   `detectBasename()` in `src/main.jsx` works the mount point out from the address bar. `npm run preview`
   serves at `/` and will not show this bug — to test it, serve `dist/` from a directory named `ascentia-education-dot-com`
   one level up (`python3 -m http.server`) and open `/ascentia-education-dot-com/` and `/ascentia-education-dot-com/en/`.

## Brand

Everything comes from the client's own social-media posters (peach ground, teal brush wordmark, puzzle
pieces, a word-per-colour slogan). The hex values were sampled from those images.

| token | hex | use |
| --- | --- | --- |
| `peach` | `#F7D2BF` | the main ground |
| `sage` | `#A9C9A2` | the alternate ground |
| `teal` / `teal-deep` | `#1C84A4` / `#0F5F78` | the wordmark colour / headings, buttons, links |
| `mauve`, `sun` | `#B88CA0`, `#F4C442` | puzzle pieces, badges, accents — fills only |
| `berry` | `#B85884` | currently unused (was the "Learn Croatian and English!" headline; large type only) |
| `sage-deep`, `mauve-deep`, `sun-deep` | see `tailwind.config.js` | the slogan words; the poster tones are too pale to read as type on peach |
| `cream` | `#FFF8F2` | cards and the navbar pill |
| `ink` / `ink-soft` | `#23343B` / `#3F5058` | body type |

`teal` is only about 3:1 on peach, and `teal-deep` about 4:1 on sage: both are for large type. Body text is
`ink`. The posters set white text on peach; the site does not, because it cannot be read. These ratios
were worked out by hand, not with a tool — re-check them before adding a colour for type.

**Type.** Fredoka (variable, 300–700) for headings, Poppins for body — **only Poppins 400 and 600 are
shipped**, so use `font-normal` or `font-semibold` and nothing else on body type. Each face is two files,
`-latin` and `-latin-ext`; the latin-ext half carries č ć š ž đ and must never be dropped.

### The logo

No vector logo exists yet. `public/images/ascentia-wordmark.webp` is the brush wordmark **keyed out of a
poster JPEG** (800px wide, transparent), and `<Wordmark lockup>` sets the "— EDUCATION —" line under it in
HTML. `public/og.jpg` is a crop of the full logo poster. `public/favicon.svg` and `<PuzzlePiece>` share one
hand-drawn path, and the PNG icons were rendered from that SVG. **Ask the client for the real logo files**
and replace all of these.

## Social posts (`marketing/`)

`npm run marketing` renders 10 Instagram (1080×1350) and 10 Facebook (1080×1080) posts, each in `hr` and
`en`, to `marketing/{instagram,facebook}/NN-{lang}.png`, and writes `marketing/captions.md`. All text is
pulled from the dictionaries, so it stays the client's own; posts are chosen by key in `marketing/render.mjs`.
It needs `google-chrome` for the headless screenshots. `marketing/` is outside `public/`, so none of it is
published on the site. Re-run it after changing any text a post uses.

`marketing/a1-courses/` is a one-off announcement of two A1 courses for adults (3 months, €300, €50
registration). **Neither ad gives a start date**: the 14 January date is not certain (user, 2026-12-06). **Advertise in the language the audience already speaks, for the language
they will learn:** Croatian classes in English, English classes in Croatian. Never a Croatian ad for
Croatian classes, or an English ad for English ones. The text came from the user on 2026-12-04. The English
ad (Croatian classes) is `adults.course` in `en.js`, the same card the site shows in its Adults section. The
Croatian ad (English classes) lives in `course.hr` in `render.mjs`, because that course is not on the site:
it does not exist yet (client, 2026-12-06). **Its Croatian is our draft.**
There are four designs (`courseDesigns`: cards, photo, sunny, words), each rendered for both courses and both
channels into `marketing/a1-courses/<n-design>/`.

## Price list

Two duties since 2026-11-17, both from NN 132/2026, both fed by **`src/priceList.js`**:

1. **An XML file for machines** (item 1584): `public/cjenik/cjenik.xml`. Name, retail price, special-offer yes/no,
   base price, in that order. There is no field for the billing unit, so that is in the name. The address never changes.
2. **The base price beside each price customers see** (item 1583): the table in `src/sections/PriceList.jsx`
   (`#price-list`, linked from the footer) and the A1 course card in `Adults.jsx`. It is shown even when nothing has
   changed. The regulation makes it optional in online advertising, but the Act (art. 7(8)) reads stricter, so we
   show it.

The 11 services, names and prices are the client's (document received 2026-12-14). The €50 registration-fee row was
added by the user and its wording is ours, as are the group headings and all the English names. Base prices are the
prices on 2026-09-10, confirmed by the user.

**The prescribed file name** is `site.priceListName` in `src/siteInfo.js`: OIB, sales place, address, its designation,
USLUGE, sequence number, `YYYYMMDD_HHMM`. The download uses it, and an identical copy of the file is kept under it in
`public/cjenik/arhiva/`. **Unconfirmed:** the OIB is right only if the client is a company. A sole trader (obrt) must use
the matični broj obrta.

**To change a price** (live by 11:00 that day):
1. Change `price` in `src/priceList.js`. Leave `base` alone. For adult Croatian or the A1 fee, also change
   `adults.course.facts` in both dictionaries (the course costs the monthly price times three).
2. Make the same change in `cjenik.xml`.
3. Raise the sequence number and timestamp in `priceListName`, and copy `cjenik.xml` to `arhiva/` under that name.
4. Link the replaced file from the price list section for 15 days. After that, delete the link and the file.

A new service's base price is its launch price, with the launch date. Every entry has the same date today, so the code
has no per-service date; `../word-and-rijec-dot-com` shows how (`baseDate`). Tests P07–P10 check all of this.

## Deployment

Push to `main` → `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages. The repo lives
in the **forge-tech-code** org. The site is served at **https://ascentia-education.com/** (domain registered
at Namecheap). `https://forge-tech-code.github.io/ascentia-education-dot-com/` is the fallback and redirects to the domain.

The custom domain is attached in the repo's **Settings → Pages → Custom domain**. With an Actions workflow
that setting is what counts; `public/CNAME` is kept to match the sibling sites and to record the domain.

The origin is typed out in six places that have to change together: `src/siteInfo.js` (`site.url`),
`public/sitemap.xml`, `public/robots.txt`, `public/404.html`, `public/CNAME` (bare domain only) and
`tests/site.config.mjs`.

### DNS (Namecheap → Advanced DNS)

```
A      @    185.199.108.153
A      @    185.199.109.153
A      @    185.199.110.153
A      @    185.199.111.153
AAAA   @    2606:50c0:8000::153
AAAA   @    2606:50c0:8001::153
AAAA   @    2606:50c0:8002::153
AAAA   @    2606:50c0:8003::153
CNAME  www  forge-tech-code.github.io.
```

GitHub redirects `www` to the apex. Tick **Enforce HTTPS** in Settings → Pages once the certificate is
issued. The Search Console Domain property is verified by a `google-site-verification` TXT on `@`; leave
it in place.

### Indexing and Google Search Console

**The site has been open to search since its launch on 2026-11-08.** `index.html` has no `robots` meta tag
(`public/404.html` keeps its own `noindex` on purpose), and `public/robots.txt` is `Allow: /` and names the
sitemap.

- **Search Console is a Domain property verified by a DNS TXT record on `@` at Namecheap.** There is no
  verification tag or file in the repo, and none is needed. Deleting that TXT record loses the property.
- The sitemap (`https://ascentia-education.com/sitemap.xml`) is submitted there. **Bump both `<lastmod>`
  values** in `public/sitemap.xml` whenever the page content changes; Google ignores `changefreq` and
  `priority`.
- To hide a page again, use a `noindex` meta tag **with robots.txt still allowing crawling**. A `Disallow`
  stops Google fetching the page, so it never sees the noindex.
- The JSON-LD in `src/components/Seo.jsx` is a `WebSite` node (Google's source for the site name shown in
  results) and an `EducationalOrganization`, joined by `@id`. Both pages emit the same root `url`, so they
  describe one entity. Check it with the Rich Results Test or Search Console → Enhancements. Its `logo` is
  the hand-drawn puzzle icon (`icon-512.png`) until the client sends the real logo.

## What's real, what's a draft

**From the client's posters, verbatim:**

- The name, the slogan "Small steps also reach big goals", "Learning through play, creativity, and
  exploration", "Join us – let's grow, learn, and play together!", "Enrolling now!", "Ages 4–6" (now 3.5–6, client 2026-12-11).
- The four `programmes.services` (Croatian lessons, English lessons, tutoring 1st–8th grade, one-on-one
  support with logic games) — from her feedback of 2026-11-08, lightly edited English. They replaced the
  "Learn Croatian and English!" poster block. On 2026-12-06 the user changed Croatian lessons to "for kids
  and adults" and "mind games" to "logic games". **Their Croatian is drafted here; she must review it.**
- `learning.items` (Emotional literacy; Empathy and belonging) — **in both languages**.
- The hero photo, the palette and the wordmark.
- `about`, `centre`, `development` and `method` (About me, About the centre, what we develop, how we work,
  and the closing line) — from her document of 2026-12-04, **in both languages, verbatim**, and the portrait
  that goes with "About me". Two edits of ours: the "What does your child gain?" list keeps only the five
  items not already among the eight development areas, and each area's description starts with a capital.
  `about.photoAlt` is ours. She gave no name for the About section, so none is shown.

**From her posters but not yet confirmed for the website:**

- Phone `+385 98 182 1274`, email `edu.ascentia@gmail.com`, address `Mirka Kustića 2, Supetar`. The two
  posters group the phone digits differently; the digits are the same.
- "Enrolling now!" is time-sensitive — ask whether it still holds.

**From the user, 2026-12-14:** the Instagram, Facebook and Google Maps links in `siteInfo.js`.

**Drafted here, not hers — she must review all of it:**

- **Every Croatian string except `learning.items`, `about`, `centre`, `development` and `method`**: the slogan (`I mali koraci vode do velikih ciljeva`),
  the hero lead, everything under `programmes`, `contact.heading`/`sub`, the meta description. These are
  translations of her English poster text.
- UI chrome in both languages: nav labels, the section headings "Programmes" and "What children learn",
  button text, alt text, the meta descriptions.

**Not on the site because nobody has supplied it:** schedules, opening hours, staff names, other staff bios,
testimonials, a contact form, a map, the founder's name.


### Don't invent

Use only what the client sends. If a section has no real content, leave it out rather than writing
plausible filler — a page that says less is recoverable, one that says something untrue about her business
is not. When she supplies Croatian wording, use hers and do not polish it.
