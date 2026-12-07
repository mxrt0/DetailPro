import { services } from '../../config/services'
import { fullAddress, navigation, site } from '../../config/site'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { SocialLinks } from '../ui/SocialLinks'

const linkClass = 'text-mist transition-colors hover:text-paper'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <a href="#home" aria-label={`${site.name} — начало`}>
            <Logo />
          </a>
          <p className="mt-5 max-w-sm leading-relaxed text-mist">
            {site.tagline}. Внимателна ръчна работа, качествени продукти и резултат, който се вижда отблизо.
          </p>
          <SocialLinks className="mt-7" />
        </div>

        <nav aria-labelledby="footer-nav" className="lg:col-span-2">
          <h2 id="footer-nav" className="font-sans text-sm font-medium tracking-normal text-paper">
            Навигация
          </h2>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-medium tracking-normal text-paper">Услуги</h2>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.id}>
                <a href="#services" className={linkClass}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-medium tracking-normal text-paper">Контакти</h2>
          <address className="mt-5 space-y-3 not-italic">
            <p>
              <a href={site.contact.phoneHref} className={linkClass}>
                {site.contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.contact.email}`} className={`${linkClass} break-words`}>
                {site.contact.email}
              </a>
            </p>
            <p className="text-mist">{fullAddress}</p>
            {site.hours.map((entry) => (
              <p key={entry.days} className="text-sm text-mist">
                {entry.days}: {entry.hours}
              </p>
            ))}
          </address>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Всички права запазени.
          </p>
          {site.demoMode && <p>Демонстрационен сайт. Цените, отзивите и данните за контакт са примерни.</p>}
          <a href="#privacy" className="transition-colors hover:text-paper">
            Политика за поверителност
          </a>
        </Container>
      </div>
    </footer>
  )
}
