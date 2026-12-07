import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { fullAddress, mapLink, site } from '../../config/site'
import { Container } from '../ui/Container'
import { LogoMark } from '../ui/Logo'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { SocialLinks } from '../ui/SocialLinks'
import { ContactForm } from './ContactForm'

function MapPanel() {
  if (site.contact.mapEmbedUrl) {
    return (
      <iframe
        title={`Карта: ${site.name}, ${fullAddress}`}
        src={site.contact.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[16/10] w-full border border-line grayscale-[0.6] invert-[0.9] hue-rotate-180"
      />
    )
  }
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden border border-line bg-coal">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:44px_44px]"
      />
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <LogoMark className="size-10 text-paper" />
        <p className="text-mist">{fullAddress}</p>
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gold transition-colors hover:text-gold-soft"
        >
          <MapPin aria-hidden="true" className="size-4" />
          Отвори в Google Maps
        </a>
      </div>
    </div>
  )
}

export function Contact() {
  const rowClass = 'flex gap-4 py-5'
  const iconClass = 'mt-0.5 size-5 shrink-0 text-gold'
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="contact-title"
          title="Запазете час"
          lead="Разкажете ни за автомобила си и какво бихте искали да постигнете. Ще се свържем с вас, за да уточним детайлите и удобен ден."
        />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-8 lg:col-span-5">
            <address className="divide-y divide-line border-y border-line not-italic">
              <div className={rowClass}>
                <Phone aria-hidden="true" strokeWidth={1.5} className={iconClass} />
                <div>
                  <p className="text-sm text-mist">Телефон</p>
                  <a href={site.contact.phoneHref} className="text-lg transition-colors hover:text-gold-soft">
                    {site.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className={rowClass}>
                <Mail aria-hidden="true" strokeWidth={1.5} className={iconClass} />
                <div className="min-w-0">
                  <p className="text-sm text-mist">Имейл</p>
                  <a href={`mailto:${site.contact.email}`} className="text-lg break-words transition-colors hover:text-gold-soft">
                    {site.contact.email}
                  </a>
                </div>
              </div>
              <div className={rowClass}>
                <MapPin aria-hidden="true" strokeWidth={1.5} className={iconClass} />
                <div>
                  <p className="text-sm text-mist">Адрес</p>
                  <p className="text-lg">{fullAddress}</p>
                </div>
              </div>
              <div className={rowClass}>
                <Clock aria-hidden="true" strokeWidth={1.5} className={iconClass} />
                <div className="w-full">
                  <p className="text-sm text-mist">Работно време</p>
                  <dl className="mt-1 space-y-1">
                    {site.hours.map((entry) => (
                      <div key={entry.days} className="flex justify-between gap-4">
                        <dt>{entry.days}</dt>
                        <dd className="text-mist">{entry.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </address>

            <MapPanel />

            <div>
              <p className="mb-3 text-sm text-mist">Последвайте ни</p>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
