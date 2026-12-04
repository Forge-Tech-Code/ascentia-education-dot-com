import { useLang } from '../i18n'
import Photo from '../components/Photo'
import PuzzlePiece from '../components/PuzzlePiece'
import Reveal from '../components/Reveal'

/** "About me" — the founder's own words and photo. She has not given a name for the page. */
export default function About() {
  const { t, responsivePhoto } = useLang()
  const photo = responsivePhoto('portrait', [400, 700, 1100])

  return (
    <section id="about" className="bg-sage py-16 sm:py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
        <Reveal className="relative max-w-xs mx-auto w-full lg:max-w-none">
          <PuzzlePiece className="absolute -top-6 -right-6 w-20 h-20 text-sun rotate-12" />
          <div className="relative aspect-[4/5] rounded-blob overflow-hidden shadow-lift">
            <Photo {...photo} sizes="(min-width: 1024px) 360px, 320px" alt={t.about.photoAlt} width={1100} height={1404} />
          </div>
        </Reveal>

        <div>
          <h2 className="section-heading">{t.about.heading}</h2>
          <div className="mt-6 space-y-4">
            {t.about.paragraphs.map((p) => (
              <p key={p} className="font-sans text-base sm:text-[17px] text-ink leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
