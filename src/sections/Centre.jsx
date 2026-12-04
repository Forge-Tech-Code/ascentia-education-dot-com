import { useLang } from '../i18n'
import BulletList from '../components/BulletList'
import Reveal from '../components/Reveal'

export default function Centre() {
  const { t } = useLang()
  const { heading, paragraphs, valuesIntro, values } = t.centre

  return (
    <section id="centre" className="bg-peach py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <div>
          <h2 className="section-heading">{heading}</h2>
          <div className="mt-6 space-y-4">
            {paragraphs.map((p) => (
              <p key={p} className="lede text-ink">{p}</p>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="card">
            <p className="font-sans font-semibold text-ink">{valuesIntro}</p>
            <BulletList items={values} className="mt-4" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
