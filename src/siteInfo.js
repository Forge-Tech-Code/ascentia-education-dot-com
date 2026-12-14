// LANGUAGE-INDEPENDENT FACTS ONLY. Anything that reads differently in
// Croatian and English lives in src/i18n/hr.js and en.js.
//
// The phone, email and address are copied from the client's own posters and
// have NOT been confirmed with her for the website yet — see CLAUDE.md →
// "What's real, what's a draft". Empty fields are simply not rendered.
export const site = {
  name: 'Ascentia Education',

  phone: '+385 98 182 1274',
  phoneHref: 'tel:+385981821274',
  email: 'edu.ascentia@gmail.com',
  emailHref: 'mailto:edu.ascentia@gmail.com',
  street: 'Mirka Kustića 2',
  town: 'Supetar',
  country: 'HR',

  // The file name NN 132/2026 prescribes for public/cjenik/cjenik.xml, given to
  // the download; the URL itself must never change. See CLAUDE.md → Price list.
  priceListName: '39724808627_CENTAR_MIRKA_KUSTICA_2_SUPETAR_01_USLUGE_1_20261214_1536.xml',

  // Full URLs. Each one shows up in the navbar, hero, contact section, footer
  // and JSON-LD as soon as it is filled in. `google` is the Maps share link.
  instagram: 'https://www.instagram.com/ascentia_edu/',
  facebook: 'https://www.facebook.com/profile.php?id=61591485794436',
  google: 'https://maps.app.goo.gl/gtsR1iLiLp846XuV8',

  // The canonical origin. Seo.jsx derives the canonical, og:url, hreflang and
  // JSON-LD from this. public/sitemap.xml, robots.txt and 404.html are static
  // files that carry their own copy — change them together.
  url: 'https://ascentia-education.com/',
}
