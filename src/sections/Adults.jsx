import { useLang } from '../i18n'
import PuzzlePiece from '../components/PuzzlePiece'
import Reveal from '../components/Reveal'

// Courses for adults. On a sun ground, not peach or sage, so it stands out
// (client, 2026-12-06) without breaking the alternation of the other sections.
export default function Adults() {
  const { t } = useLang()
  const { course } = t.adults

  return (
    <section id="adults" className="bg-sun py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <h2 className="section-heading">{t.adults.heading}</h2>

        {/* The A1 Croatian course */}
        <Reveal className="mt-10">
          <div className="card relative overflow-hidden text-center">
            <PuzzlePiece className="absolute -top-6 -right-6 w-24 h-24 text-mauve rotate-12 opacity-80" />
            <p className="inline-block rounded-full bg-sun px-4 py-1.5 font-sans text-[13px] font-semibold text-ink">
              {course.badge}
            </p>
            <h3 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-teal-deep">{course.title}</h3>
            <dl className="mt-5 mx-auto grid sm:grid-cols-3 gap-2 sm:gap-3 max-w-xs sm:max-w-lg">
              {course.facts.map(([label, value, base]) => (
                <div key={label} className="flex items-center justify-between gap-3 sm:gap-0 sm:flex-col sm:justify-start rounded-2xl bg-peach px-4 sm:px-3 py-2.5 sm:py-3 sm:text-center">
                  <dt className="text-left sm:text-center font-sans text-sm text-ink">{label}</dt>
                  <dd className="text-right sm:text-center whitespace-nowrap font-display font-semibold text-2xl sm:text-3xl text-teal-deep">
                    {value}
                    {base && (
                      <span className="block whitespace-normal font-sans font-normal text-[10px] leading-snug text-ink/55">
                        {t.priceList.baseOn} <span className="whitespace-nowrap">{base}</span>
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 font-sans text-base sm:text-lg font-semibold text-ink">{course.note}</p>
            <a href="#contact" className="btn-primary mt-5">{course.enquire}</a>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
