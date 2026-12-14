import { useLang } from '../i18n'
import { euro, priceList } from '../priceList.js'
import { site } from '../siteInfo'
import Reveal from '../components/Reveal'

/** Every price with its base price, and the XML file the law requires. */
export default function PriceList() {
  const { t, lang, asset } = useLang()
  const p = t.priceList

  return (
    <section id="price-list" className="bg-peach pt-16 sm:pt-24 pb-4">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <h2 className="section-heading">{p.heading}</h2>

        <Reveal className="mt-10">
          <div className="card px-4 sm:px-8">
            <table className="w-full table-fixed font-sans text-[14px] sm:text-[15px] text-ink">
              <thead className="text-[13px] text-ink-soft align-bottom">
                <tr>
                  <th scope="col" className="text-left font-normal pb-2">{p.service}</th>
                  <th scope="col" className="w-[5.5rem] sm:w-40 text-right font-normal pl-2 pb-2">{p.base}</th>
                  <th scope="col" className="w-[3.75rem] sm:w-28 text-right font-normal pl-2 pb-2">{p.now}</th>
                </tr>
              </thead>
              {Object.entries(p.groups).map(([group, heading]) => (
                <tbody key={group} className="border-t border-ink/15">
                  <tr>
                    <th scope="rowgroup" colSpan={3} className="text-left pt-5 pb-1 font-display font-semibold text-xl text-teal-deep">{heading}</th>
                  </tr>
                  {priceList.filter((item) => item.group === group).map(({ id, price, base }, i, rows) => (
                    <tr key={id} className="align-baseline">
                      <th scope="row" className={`text-left font-normal py-1.5 hyphens-auto [overflow-wrap:anywhere] ${i === rows.length - 1 ? 'pb-5' : ''}`}>
                        <span className="flex items-baseline gap-3">
                          {p.services[id]}
                          <span aria-hidden="true" className="hidden sm:block flex-1 border-b border-dotted border-ink/30" />
                        </span>
                      </th>
                      <td className="text-right tabular-nums text-ink-soft">{euro(base, lang)}</td>
                      <td className="text-right tabular-nums font-semibold">{euro(price, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>

            <div className="border-t border-ink/15 pt-5 font-sans text-[14px] text-ink-soft">
              <p>{p.note}</p>
              <a
                href={asset('cjenik/cjenik.xml')}
                download={site.priceListName}
                className="inline-block mt-2 underline underline-offset-4 hover:text-teal-deep"
              >
                {p.download}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
