import { useLang } from '../i18n'
import Reveal from '../components/Reveal'

export default function Method() {
  const { t } = useLang()
  const { heading, intro, steps, closing } = t.method

  return (
    <section id="method" className="bg-peach py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <h2 className="section-heading">{heading}</h2>
        <p className="lede mt-3 max-w-3xl">{intro}</p>

        <Reveal className="mt-10">
        <ol className="grid md:grid-cols-2 gap-5">
          {steps.map((step, i) => (
            <li key={step.title} className={`card flex gap-5 items-start ${i === 0 ? 'md:col-span-2' : ''}`}>
              <span aria-hidden="true" className="shrink-0 grid place-items-center h-11 w-11 rounded-full bg-sun font-display font-semibold text-xl text-ink">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-teal-deep leading-tight">{step.title}</h3>
                <p className="mt-2 font-sans text-base text-ink">{step.body}</p>
                {step.list.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {step.list.map((item) => (
                      <li key={item} className="rounded-full bg-peach px-3.5 py-1.5 font-sans text-[14px] text-ink">{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        </Reveal>

        <p className="mt-14 text-center font-display font-semibold text-teal-deep leading-snug" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.1rem)' }}>
          {closing}
        </p>
      </div>
    </section>
  )
}
