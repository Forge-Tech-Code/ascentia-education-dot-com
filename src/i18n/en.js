// ENGLISH. Everything here is taken from the client's own posters, except the
// short UI chrome (nav labels, section headings, button text, alt text, meta).
// Nothing may be added that she did not say: no prices, hours or names.
// Same shape as hr.js — the build fails if they drift (see ./index.jsx).
export default {
  meta: {
    title: 'Ascentia Education — Supetar, Brač',
    description:
      'Ascentia Education in Supetar on the island of Brač: learning through play, creativity and exploration for ages 3.5–6, and Croatian and English for kids and adults.',
    ogDescription: 'Small steps also reach big goals. Learning through play for ages 3.5–6, and Croatian and English for kids and adults, in Supetar on Brač.',
  },
  site: {
    tagline: 'Small steps also reach big goals',
    location: 'Supetar, island of Brač',
  },
  nav: {
    about: 'About',
    adults: 'For adults',
    programmes: 'Programmes',
    method: 'How we work',
    contact: 'Contact',
  },
  switcher: {
    aria: 'Language',
  },
  hero: {
    // One chunk per colour, in the order of the poster.
    slogan: ['Small', 'steps', 'also', 'reach', 'big', 'goals'],
    lead: 'Learning through play, creativity, and exploration.',
    cta: 'Get in touch',
    secondary: 'Our programmes',
    photoAlt: 'A child and an adult putting a floor puzzle together',
  },
  // about, centre, development and method: the client's own text, 2026-12-04.
  about: {
    heading: 'About Me',
    photoAlt: 'The founder of Ascentia',
    paragraphs: [
      'I am a mother of two boys, a graduate engineer of marine biology and ecology, and I have completed the Pedagogical-Psychological-Didactic-Methodological Education Programme (PPDMO), which qualifies me to teach.',
      'My greatest passions are nature, child development and sharing knowledge. Through motherhood, I have learned so much about the uniqueness of every child’s development and the importance of providing children with support, understanding and an encouraging environment in which they can thrive.',
      'While working in schools across the island of Brač, I discovered my natural ability to connect with children and support their progress. Later, through my experience working in kindergartens, I realised just how meaningful my influence could be on children’s educational and personal development. The positive changes I observed were also recognised by my colleagues and the children’s parents, which inspired me to take the next step and establish my own educational centre.',
      'And so Ascentia was born – a place created out of love for children, learning and the desire to give every child the opportunity to grow and develop according to their individual abilities and needs.',
      'My greatest reward is knowing that I have made a positive difference in a child’s life and supported their parents along the journey.',
    ],
  },
  centre: {
    heading: 'About the Centre',
    paragraphs: [
      'Ascentia is an educational centre dedicated to supporting children’s holistic development through play, exploration, creativity and experiential learning.',
      'Our approach is based on active child participation, respect for individual needs and interests, and the creation of a safe, stimulating and inclusive environment where every child can learn and progress at their own pace.',
    ],
    valuesIntro: 'Our everyday approach is guided by:',
    values: [
      'Learning through play and hands-on experiences',
      'Encouraging children to take an active role in their learning',
      'A holistic approach to child development',
      'Exploration, discovery and experimentation',
      'An individualised approach to every child',
      'Collaboration and open communication with parents',
      'Inclusion and respect for individual differences',
      'Developing essential life and social skills rather than focusing solely on traditional instruction',
    ],
  },
  development: {
    heading: 'What Do We Encourage and Develop?',
    intro: 'At Ascentia, we focus on all important areas of a child’s development.',
    areas: [
      { title: 'Cognitive Development', body: 'Encouraging thinking, memory, reasoning and the acquisition of new knowledge.' },
      { title: 'Social and Emotional Development', body: 'Recognising and expressing emotions, developing empathy and building positive relationships.' },
      { title: 'Psychomotor Development', body: 'Developing movement, coordination, balance and fine motor skills.' },
      { title: 'Self-Regulation', body: 'Gradually developing the ability to manage emotions, behaviour and reactions.' },
      { title: 'Speech and Language Development', body: 'Expanding vocabulary, communication, self-expression and language comprehension.' },
      { title: 'Pre-Reading and Early Numeracy Skills', body: 'Building the foundations for future reading, writing and mathematical understanding.' },
      { title: 'Attention and Concentration', body: 'Developing focus, patience and perseverance during activities.' },
      { title: 'Independence and Socialisation', body: 'Encouraging independence, cooperation, responsibility and self-confidence.' },
    ],
    // Her list also repeats seven of the areas above; only the five it adds are kept.
    gainsHeading: 'What Does Your Child Gain?',
    gainsIntro: 'Through carefully planned activities and everyday interactions, we support children in developing an understanding of:',
    gains: [
      'Individual developmental stages and needs',
      'Attachment and a sense of security',
      'Adapting to new environments',
      'Separation anxiety and emotional needs',
      'Different temperaments and personalities',
    ],
  },
  method: {
    heading: 'How Do We Work?',
    intro: 'We use a variety of teaching methods and approaches that make learning natural, engaging and appropriate for each child’s age and developmental stage.',
    steps: [
      {
        title: 'Learning Through Play',
        body: 'Play is at the heart of children’s learning and development. We use different types of play to encourage creativity, communication, social skills and independence:',
        list: ['Free play', 'Symbolic play', 'Constructive play', 'Educational and didactic games', 'Exploratory play', 'Role-play'],
      },
      {
        title: 'Positive Reinforcement',
        body: 'Through praise, encouragement and support, we help children build self-confidence, motivation and a sense of achievement.',
        list: [],
      },
      {
        title: 'Individualised Approach',
        body: 'We adapt activities to each child’s abilities, interests, needs and individual pace of development.',
        list: [],
      },
      {
        title: 'Language and Communication Activities',
        body: 'Through storytelling, retelling, describing, conversation and picture-book reading, we encourage speech, language and communication skills.',
        list: [],
      },
      {
        title: 'Mathematical Activities',
        body: 'Through practical and enjoyable tasks, children explore early mathematical concepts through:',
        list: ['Sorting and categorising', 'Comparing', 'Counting', 'Sequencing and recognising patterns'],
      },
      {
        title: 'Nature and Science Activities',
        body: 'Through simple experiments, nature exploration and observation, children develop curiosity, a spirit of discovery and a better understanding of the world around them.',
        list: [],
      },
      {
        title: 'Movement and Motor Skills Activities',
        body: 'Through coordination exercises, movement games and various motor activities, we encourage the development of gross and fine motor skills, balance and physical coordination.',
        list: [],
      },
    ],
    closing: 'Ascentia – A place where curiosity grows and every little step leads to great progress.',
  },
  programmes: {
    heading: 'Programmes',
    sub: 'Join us — let’s grow, learn, and play together!',
    early: {
      badge: 'Enrolling now!',
      title: 'Ages 3.5–6',
      body: 'Learning through play, creativity, and exploration.',
    },
    // From the client's feedback, 2026-11-08.
    // This word in a service's body links to the adult courses section.
    adultsLink: 'adults',
    services: [
      { title: 'Croatian lessons', body: 'For kids and adults' },
      { title: 'English lessons', body: 'For kids and adults' },
      { title: 'Tutoring', body: 'For pupils from 1st to 8th grade' },
      {
        title: 'One-on-one support',
        body: 'Individual work with children who find learning difficult, using logic games',
      },
    ],
  },
  // Adult courses, their own section (2026-12-06).
  adults: {
    heading: 'Courses for adults',
    // The A1 course, as the user gave it on 2026-12-04. Also the English-language ad.
    course: {
      badge: 'New A1 course',
      title: 'Croatian classes for adults',
      // Label, value and, for a price, its base price.
      facts: [['Duration', '3 months'], ['Price', '€300', '€300'], ['Registration fee', '€50', '€50']],
      note: 'Small group, limited spaces!',
      enquire: 'Register or enquire',
    },
  },
  learning: {
    heading: 'What children learn',
    items: {
      literacy: {
        title: 'Emotional literacy',
        intro: 'Children learn to:',
        points: [
          'Recognize and name happiness, sadness, anger, and fear',
          'Calm down and control impulses in challenging moments',
          'Express emotions without big outbursts',
        ],
      },
      empathy: {
        title: 'Empathy and belonging',
        intro: 'Children develop the ability to:',
        points: [
          'Understand how others feel in a given situation',
          'Comfort a friend and help younger children',
          'Feel safe and connected within their group',
        ],
      },
    },
  },
  contact: {
    heading: 'Take the first step today!',
    sub: 'Sign up!',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    follow: 'Follow us',
    find: 'Find us',
  },
  // Our translation of the client's Croatian service names; she must review it.
  priceList: {
    heading: 'Price list',
    service: 'Service',
    base: 'Price on 10\u00a0Sep\u00a02026',
    baseOn: 'Price on 10\u00a0Sep\u00a02026:',
    now: 'Price now',
    groups: {
      children: 'For children',
      adults: 'For adults',
      support: 'Tutoring and advice',
    },
    services: {
      early: 'Early years programme, ages 3.5–6 (per month)',
      calmRoom: 'Play in the “calm room” (per hour)',
      englishChildren: 'English for children (per month)',
      croatianChildren: 'Croatian for children from abroad (per month)',
      individual: 'One-on-one work with neurodivergent children (per hour)',
      workshops: 'Children’s workshops (per week)',
      englishAdults: 'English for adults (per month)',
      croatianAdults: 'Croatian for adults (per month)',
      a1Fee: 'Registration fee, Croatian for adults A1 (one-off)',
      tutoring: 'Tutoring, various subjects (per hour)',
      adviceInPerson: 'Advice session in person, 30 minutes (per session)',
      advicePhone: 'Advice session by phone, 30 minutes (per session)',
    },
    note: 'The earlier price is shown because Croatian law requires it, even when nothing has changed.',
    download: 'Download the price list (XML, in Croatian)',
  },
  footer: {
    priceList: 'Price list',
    backToTop: 'Back to top',
  },
}
