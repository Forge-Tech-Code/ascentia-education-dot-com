// CROATIAN. Only `learning.items` is the client's own Croatian, copied from
// her posters. EVERYTHING ELSE HERE IS A DRAFT TRANSLATION of her English
// poster text, written for the first review and not yet approved by her —
// see CLAUDE.md → "What's real, what's a draft". Replace it with her wording
// as she sends it; do not polish it on her behalf.
// Same shape as en.js — the build fails if they drift (see ./index.jsx).
export default {
  meta: {
    title: 'Ascentia Education — Supetar, Brač',
    description:
      'Ascentia Education u Supetru na Braču: učenje kroz igru, kreativnost i istraživanje za djecu od 3,5 do 6 godina te hrvatski i engleski za djecu i odrasle.',
    ogDescription: 'I mali koraci vode do velikih ciljeva. Učenje kroz igru za djecu od 3,5 do 6 godina te hrvatski i engleski za djecu i odrasle, u Supetru na Braču.',
  },
  site: {
    tagline: 'I mali koraci vode do velikih ciljeva',
    location: 'Supetar, otok Brač',
  },
  nav: {
    about: 'O meni',
    adults: 'Za odrasle',
    programmes: 'Programi',
    method: 'Kako radimo',
    contact: 'Kontakt',
  },
  switcher: {
    aria: 'Jezik',
  },
  hero: {
    // One chunk per colour. Five chunks to the English six — allowed, see
    // FREE_LENGTH in ./index.jsx.
    slogan: ['I mali', 'koraci', 'vode', 'do velikih', 'ciljeva'],
    lead: 'Učenje kroz igru, kreativnost i istraživanje.',
    cta: 'Javite nam se',
    secondary: 'Naši programi',
    photoAlt: 'Dijete i odrasla osoba zajedno slažu podnu slagalicu',
  },
  // about, centre, development and method: the client's own Croatian, verbatim,
  // 2026-12-04 (only photoAlt is ours).
  about: {
    heading: 'O meni',
    photoAlt: 'Osnivačica Ascentije',
    paragraphs: [
      'Mama sam dvojice sinova, diplomirana inženjerka biologije i ekologije mora te nositeljica završenog programa pedagoško-psihološko-didaktičko-metodičkog obrazovanja (PPDMO), koji mi omogućuje izvođenje nastave.',
      'Moje najveće strasti su priroda, odgoj djece i prenošenje znanja. Kroz majčinstvo sam naučila koliko je svaki dječji razvoj poseban i koliko je važno djeci pružiti podršku, razumijevanje i poticajno okruženje.',
      'Tijekom rada u školama na otoku Braču prepoznala sam svoju sposobnost povezivanja s djecom i poticanja njihovog napretka. Kasnije, kroz rad u dječjim vrtićima, dodatno sam osvijestila koliko svojim pristupom mogu pozitivno utjecati na dječji razvoj. Promjene i napredak primjećivali su i moje kolegice i roditelji, što mi je pružilo dodatnu motivaciju za stvaranje vlastitog edukacijskog centra.',
      'Tako je nastala Ascentia – mjesto nastalo iz ljubavi prema djeci, učenju i želje da svakom djetetu pružim priliku za rast i razvoj u skladu s njegovim mogućnostima i potrebama.',
      'Najveći mi je dar znati da sam pomogla djetetu i njegovim roditeljima na njihovom zajedničkom putu odrastanja.',
    ],
  },
  centre: {
    heading: 'O edukacijskom centru',
    paragraphs: [
      'Ascentia je edukacijski centar posvećen cjelovitom razvoju djece kroz igru, istraživanje, kreativnost i iskustveno učenje.',
      'Naš pristup temelji se na aktivnoj ulozi djeteta, uvažavanju individualnih potreba i interesa te stvaranju sigurnog, poticajnog i inkluzivnog okruženja u kojem svako dijete može napredovati vlastitim tempom.',
    ],
    valuesIntro: 'U svakodnevnom radu njegujemo:',
    values: [
      'Učenje kroz igru i iskustvo',
      'Aktivnu ulogu djeteta u procesu učenja',
      'Holistički pristup dječjem razvoju',
      'Istraživanje, otkrivanje i eksperimentiranje',
      'Individualizirani pristup svakom djetetu',
      'Suradnju i otvorenu komunikaciju s roditeljima',
      'Inkluziju i uvažavanje različitosti',
      'Razvoj životnih i socijalnih kompetencija, umjesto usmjerenosti isključivo na tradicionalno podučavanje',
    ],
  },
  development: {
    heading: 'Što potičemo i razvijamo?',
    intro: 'U Ascentiji pažnju posvećujemo svim važnim područjima dječjeg razvoja:',
    areas: [
      { title: 'Kognitivni razvoj', body: 'Poticanje mišljenja, pamćenja, zaključivanja i stjecanja novih spoznaja.' },
      { title: 'Socioemocionalni razvoj', body: 'Prepoznavanje i izražavanje emocija, razvoj empatije i izgradnja kvalitetnih odnosa.' },
      { title: 'Psihomotorički razvoj', body: 'Razvoj pokreta, koordinacije, ravnoteže i fine motorike.' },
      { title: 'Samoregulacija', body: 'Postupno razvijanje sposobnosti upravljanja emocijama, ponašanjem i reakcijama.' },
      { title: 'Govorno-jezični razvoj', body: 'Bogaćenje rječnika, izražavanje, komunikacija i razumijevanje jezika.' },
      { title: 'Predčitalačke i predmatematičke vještine', body: 'Stvaranje temelja za buduće usvajanje čitanja, pisanja i matematičkih pojmova.' },
      { title: 'Pažnja i koncentracija', body: 'Razvijanje usmjerenosti, strpljenja i ustrajnosti u aktivnostima.' },
      { title: 'Samostalnost i socijalizacija', body: 'Poticanje neovisnosti, suradnje, odgovornosti i sigurnosti u sebe.' },
    ],
    // Her list also repeats seven of the areas above; only the five it adds are kept.
    gainsHeading: 'Što dijete dobiva?',
    gainsIntro: 'Kroz pažljivo osmišljene aktivnosti i svakodnevnu interakciju potičemo razumijevanje i uvažavanje:',
    gains: [
      'Dječjih razvojnih faza i individualnih razvojnih potreba',
      'Privrženosti i osjećaja sigurnosti',
      'Procesa adaptacije na novo okruženje',
      'Separacijske anksioznosti i emocionalnih potreba',
      'Različitosti temperamenta',
    ],
  },
  method: {
    heading: 'Kako radimo?',
    intro: 'U radu s djecom koristimo različite metode i pristupe koji učenje čine prirodnim, zanimljivim i prilagođenim njihovoj dobi.',
    steps: [
      {
        title: 'Učenje kroz igru',
        body: 'Igra je temelj dječjeg učenja i razvoja. Koristimo različite vrste igre za poticanje kreativnosti, govora, socijalnih vještina i samostalnosti:',
        list: ['Slobodna igra', 'Simbolička igra', 'Konstruktivna igra', 'Didaktička igra', 'Istraživačka igra', 'Igra uloga'],
      },
      {
        title: 'Pozitivno poticanje',
        body: 'Pohvalom, ohrabrivanjem i podrškom gradimo dječje samopouzdanje, motivaciju i osjećaj uspjeha.',
        list: [],
      },
      {
        title: 'Individualizirani pristup',
        body: 'Aktivnosti prilagođavamo sposobnostima, interesima, potrebama i tempu razvoja svakog djeteta.',
        list: [],
      },
      {
        title: 'Govorno-jezične aktivnosti',
        body: 'Kroz pričanje, prepričavanje, opisivanje, razgovor i čitanje slikovnica potičemo razvoj govora, jezika i komunikacijskih vještina.',
        list: [],
      },
      {
        title: 'Matematičke aktivnosti',
        body: 'Kroz praktične i zabavne zadatke djeca usvajaju prve matematičke pojmove putem:',
        list: ['Razvrstavanja', 'Uspoređivanja', 'Brojanja', 'Nizanja i prepoznavanja uzoraka'],
      },
      {
        title: 'Prirodoslovne aktivnosti',
        body: 'Kroz pokuse, istraživanje prirode i opažanje djeca razvijaju znatiželju, istraživački duh i razumijevanje svijeta oko sebe.',
        list: [],
      },
      {
        title: 'Motoričke aktivnosti',
        body: 'Vježbama koordinacije, pokretnim igrama i raznovrsnim motoričkim zadacima potičemo razvoj grube i fine motorike, ravnoteže i tjelesne spretnosti.',
        list: [],
      },
    ],
    closing: 'Ascentia – mjesto gdje znatiželja raste, a svaki mali korak znači veliki napredak.',
  },
  programmes: {
    heading: 'Programi',
    sub: 'Pridružite nam se – rastimo, učimo i igrajmo se zajedno!',
    early: {
      badge: 'Upisi u tijeku!',
      title: 'Od 3,5 do 6 godina',
      body: 'Učenje kroz igru, kreativnost i istraživanje.',
    },
    // Drafted from the client's English feedback (2026-11-08) — she must review it.
    // This word in a service's body links to the adult courses section.
    adultsLink: 'odrasle',
    services: [
      { title: 'Hrvatski jezik', body: 'Za djecu i odrasle' },
      { title: 'Engleski jezik', body: 'Za djecu i odrasle' },
      { title: 'Instrukcije', body: 'Za učenike od 1. do 8. razreda' },
      {
        title: 'Individualni rad',
        body: 'Rad jedan na jedan s djecom koja imaju poteškoća u učenju, uz logičke igre',
      },
    ],
  },
  // Adult courses, their own section (2026-12-06).
  adults: {
    heading: 'Tečajevi za odrasle',
    // Our draft of the English entry (2026-12-04) — she must review it.
    course: {
      badge: 'Novi tečaj A1',
      title: 'Hrvatski jezik za odrasle',
      // Label, value and, for a price, its base price.
      facts: [['Trajanje', '3 mjeseca'], ['Cijena', '300 €', '300 €'], ['Upisnina', '50 €', '50 €']],
      note: 'Mala grupa, ograničen broj mjesta!',
      enquire: 'Prijave i upiti',
    },
  },
  learning: {
    heading: 'Što djeca uče',
    // The client's own Croatian, verbatim from her posters.
    items: {
      literacy: {
        title: 'Emocionalna pismenost',
        intro: 'Dijete uči:',
        points: [
          'Prepoznati i imenovati sreću, tugu, ljutnju i strah',
          'Smiriti se i kontrolirati impulse u teškim trenucima',
          'Izraziti emocije bez burnih reakcija',
        ],
      },
      empathy: {
        title: 'Empatija i pripadnost',
        intro: 'Dijete razvija sposobnost da:',
        points: [
          'Razumije kako se drugi osjećaju u određenoj situaciji',
          'Utješi prijatelja i pomogne mlađima od sebe',
          'Osjeti sigurnost i pripadnost u svojoj skupini',
        ],
      },
    },
  },
  contact: {
    heading: 'Napravite prvi korak već danas!',
    sub: 'Prijavite se!',
    phone: 'Telefon',
    email: 'E-pošta',
    address: 'Adresa',
    follow: 'Pratite nas',
    find: 'Pronađite nas',
  },
  // The client's service names, the same as in public/cjenik/cjenik.xml. The rest of the wording is ours.
  priceList: {
    heading: 'Cjenik',
    service: 'Usluga',
    base: 'Cijena na 10.\u00a09.\u00a02026.',
    baseOn: 'Cijena na 10.\u00a09.\u00a02026.:',
    now: 'Cijena danas',
    groups: {
      children: 'Za djecu',
      adults: 'Za odrasle',
      support: 'Repeticije i savjetovanje',
    },
    services: {
      early: 'Odgojno-obrazovni program za djecu (3,5 – 6 god) (mjesečno)',
      calmRoom: 'Igranje u "mirnoj sobi" (po satu)',
      englishChildren: 'Engleski jezik za djecu (mjesečno)',
      croatianChildren: 'Hrvatski jezik za stranu djecu (mjesečno)',
      individual: 'Individualni rad s neurodivergentnom djecom (po satu)',
      workshops: 'Radionice za djecu (po tjednu)',
      englishAdults: 'Engleski jezik za odrasle (mjesečno)',
      croatianAdults: 'Hrvatski jezik za odrasle (mjesečno)',
      a1Fee: 'Upisnina – Hrvatski jezik za odrasle (A1) (jednokratno)',
      tutoring: 'Satovi repeticije (razni predmeti) (po satu)',
      adviceInPerson: 'Savjetovanje uživo (30 minuta) (po terminu)',
      advicePhone: 'Savjetovanje preko telefona (30 minuta) (po terminu)',
    },
    note: 'Bazna cijena je cijena koja je vrijedila 10.\u00a09.\u00a02026. Ističe se i kad se cijena nije promijenila.',
    download: 'Preuzmite cjenik (XML)',
  },
  footer: {
    priceList: 'Cjenik',
    backToTop: 'Natrag na vrh',
  },
}
