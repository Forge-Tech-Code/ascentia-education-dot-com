import { useEffect } from 'react'
import { LangProvider } from './i18n'
import Seo from './components/Seo'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Centre from './sections/Centre'
import Programmes from './sections/Programmes'
import Adults from './sections/Adults'
import Development from './sections/Development'
import Method from './sections/Method'
import Learning from './sections/Learning'
import Contact from './sections/Contact'

/**
 * The whole page. Two grounds alternate, starting and ending on peach: hero,
 * about, centre, programmes, development, learning, method, contact, footer.
 * The adult courses sit between learning and method on sun, outside the
 * alternation, so they stand out.
 *
 * `lang` comes from the ROUTE, not from state: src/routes.jsx mounts this
 * once per language and vite-react-ssg prerenders each to its own HTML file.
 */
export default function App({ lang }) {
  useEffect(() => {
    // Enables the scroll-reveal styles only once JS is running, so the
    // prerendered page is never left invisible.
    document.documentElement.classList.add('reveal-ready')
  }, [])

  return (
    <LangProvider lang={lang}>
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Centre />
        <Programmes />
        <Development />
        <Learning />
        <Adults />
        <Method />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
