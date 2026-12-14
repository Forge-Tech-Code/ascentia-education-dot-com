import { site } from '../siteInfo'
import { useLang } from '../i18n'
import Reveal from '../components/Reveal'
import { SocialIcon, socials } from '../components/SocialLinks'

/**
 * Phone, email, address and her profiles — nothing else. No form (FormSubmit needs the
 * client to activate it), no map, no opening hours: none of that has been
 * supplied. A row whose value is empty in src/siteInfo.js is not rendered.
 */
export default function Contact() {
  const { t } = useLang()

  const rows = [
    { label: t.contact.phone, value: site.phone, href: site.phoneHref },
    { label: t.contact.email, value: site.email, href: site.emailHref },
    { label: t.contact.address, value: site.street && `${site.street}, ${site.town}` },
  ].filter((row) => row.value)

  return (
    <section id="contact" className="bg-sage py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <h2 className="section-heading">{t.contact.heading}</h2>
        <p className="mt-3 font-display font-semibold uppercase text-2xl text-ink">{t.contact.sub}</p>

        <Reveal className="mt-10">
          <dl className="grid md:grid-cols-3 gap-5">
            {rows.map(({ label, value, href }) => (
              <div key={label} className="card">
                <dt className="label">{label}</dt>
                <dd className="mt-2 font-sans font-semibold text-[17px] text-teal-deep break-words">
                  {href ? (
                    <a href={href} className="underline decoration-teal/40 underline-offset-4 hover:decoration-teal-deep">
                      {value}
                    </a>
                  ) : (
                    <address className="not-italic">{value}</address>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-col md:flex-row gap-5">
              {socials.map(({ name, href }) => (
                <li key={name} className="flex-1">
                  <a href={href} className="flex items-center gap-4 rounded-soft bg-teal-deep px-7 py-5 text-cream shadow-soft transition-colors duration-300 hover:bg-ink">
                    <span className="flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-sun text-ink">
                      <SocialIcon name={name} className="w-6 h-6" />
                    </span>
                    <span>
                      <span className="block font-sans text-sm">{name === 'Google' ? t.contact.find : t.contact.follow}</span>
                      <span className="block font-display font-semibold text-[22px] leading-tight">{name}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  )
}
