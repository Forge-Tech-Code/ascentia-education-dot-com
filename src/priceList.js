// Every price the centre charges, in EUR. The price table, the A1 course card
// and public/cjenik/cjenik.xml all have to agree with this list; the tests
// compare them. See CLAUDE.md → Price list before changing a price.
//
// `base` is the price on 2026-09-10 and never changes. The names are
// `priceList.services` in each dictionary; the Croatian ones are also the
// names in the XML file.
export const priceList = [
  { id: 'early', group: 'children', price: 350, base: 350 },
  { id: 'calmRoom', group: 'children', price: 20, base: 20 },
  { id: 'englishChildren', group: 'children', price: 60, base: 60 },
  { id: 'croatianChildren', group: 'children', price: 75, base: 75 },
  { id: 'individual', group: 'children', price: 25, base: 25 },
  { id: 'workshops', group: 'children', price: 200, base: 200 },
  { id: 'englishAdults', group: 'adults', price: 75, base: 75 },
  { id: 'croatianAdults', group: 'adults', price: 100, base: 100 },
  { id: 'a1Fee', group: 'adults', price: 50, base: 50 },
  { id: 'tutoring', group: 'support', price: 20, base: 20 },
  { id: 'adviceInPerson', group: 'support', price: 15, base: 15 },
  { id: 'advicePhone', group: 'support', price: 10, base: 10 },
]

/** English puts the sign first, Croatian last, as the rest of the page does. */
export const euro = (n, lang) => (lang === 'hr' ? `${n} €` : `€${n}`)
