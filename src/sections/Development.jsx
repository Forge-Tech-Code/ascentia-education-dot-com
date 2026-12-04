import { useLang } from '../i18n'
import BulletList from '../components/BulletList'
import PuzzlePiece from '../components/PuzzlePiece'
import Reveal from '../components/Reveal'

const ACCENTS = ['bg-mauve', 'bg-sun', 'bg-teal', 'bg-sage-deep']

export default function Development() {
  const { t } = useLang()
  const { heading, intro, areas, gainsHeading, gainsIntro, gains } = t.development

  return (
    <section id="development" className="bg-peach py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <h2 className="section-heading">{heading}</h2>
        <p className="lede mt-3">{intro}</p>

        <Reveal className="mt-10">
          <div className="grid sm:grid-cols-2 gap-5">
            {areas.map((area, i) => (
              <div key={area.title} className="card">
                <span aria-hidden="true" className={`block h-2 w-14 rounded-full ${ACCENTS[i % ACCENTS.length]}`} />
                <h3 className="mt-4 font-display font-semibold text-xl sm:text-2xl text-teal-deep leading-tight">{area.title}</h3>
                <p className="mt-2 font-sans text-base text-ink">{area.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="card relative overflow-hidden sm:flex sm:gap-10">
            <PuzzlePiece className="hidden sm:block shrink-0 w-20 h-20 text-mauve -rotate-12" />
            <div>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-teal-deep">{gainsHeading}</h3>
              <p className="mt-3 font-sans font-semibold text-ink">{gainsIntro}</p>
              <BulletList items={gains} className="mt-4" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
