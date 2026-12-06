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
          {/* Native <details>: her full text stays in the prerendered page, and it
              opens without JavaScript. Closed, the eight areas take a few rows. */}
          <div className="grid sm:grid-cols-2 gap-4 items-start">
            {areas.map((area, i) => (
              <details key={area.title} className="group card !py-5">
                <summary className="flex items-center gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className={`self-stretch w-2 shrink-0 rounded-full ${ACCENTS[i % ACCENTS.length]}`} />
                  {/* Room for two lines, so every closed card is the same height. */}
                  <h3 className="flex-1 flex items-center min-h-[2.5em] font-display font-semibold text-xl sm:text-2xl text-teal-deep leading-tight">{area.title}</h3>
                  <span aria-hidden="true" className="shrink-0 grid place-items-center h-8 w-8 rounded-full bg-peach font-display font-semibold text-xl text-teal-deep transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pl-6 font-sans text-base text-ink">{area.body}</p>
              </details>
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
