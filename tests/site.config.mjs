// What the shared tests (general / browser) need to know about this site.
// The pages come from the locale table, so a new language is tested as soon
// as it is added there.
import { LANGS, localePath, localeTag } from '../src/i18n/locales.js'

export const site = {
  origin: 'https://ascentia-education.com',
  // The github.io project-pages path, which the same build must also work under.
  subPath: '/ascentia-education-dot-com/',
  pages: LANGS.map((lang) => ({ path: localePath[lang], lang: localeTag[lang], indexable: true })),
  notFoundPage: true,
}
