import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { navigation, site } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

const sectionIds = navigation.map((item) => item.href.slice(1))

export function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const solid = scrolled || open

  const navigateFromMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href')
    if (!href?.startsWith('#')) return
    event.preventDefault()
    setOpen(false)
    window.setTimeout(() => {
      history.pushState(null, '', href)
      document.querySelector(href)?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'border-b border-line bg-night/92 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-gold focus:px-4 focus:py-2 focus:text-night"
      >
        Към основното съдържание
      </a>
      <Container className="flex h-18 items-center justify-between gap-6">
        <a href="#home" aria-label={`${site.name} — начало`} onClick={navigateFromMenu}>
          <Logo />
        </a>

        <nav aria-label="Основна навигация" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative px-3.5 py-2 text-[0.95rem] transition-colors duration-300 after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 after:ease-out-soft ${
                      isActive
                        ? 'text-paper after:scale-x-100'
                        : 'text-mist after:scale-x-0 hover:text-paper hover:after:scale-x-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="#contact" className={`max-sm:h-10 max-sm:px-4 ${open ? 'max-sm:hidden' : 'max-[339px]:hidden'}`}>
            <span className="sm:hidden">Запитване</span>
            <span className="max-sm:hidden">Изпрати запитване</span>
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Затвори менюто' : 'Отвори менюто'}
            className="grid size-11 place-items-center rounded-[3px] border border-line text-paper transition-colors hover:border-gold lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-night lg:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between gap-10 py-8">
          <nav aria-label="Мобилна навигация">
            <ul className="divide-y divide-line border-y border-line">
              {navigation.map((item) => {
                const isActive = active === item.href.slice(1)
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={navigateFromMenu}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center justify-between py-4 font-display text-xl transition-colors ${
                        isActive ? 'text-gold-soft' : 'text-paper hover:text-gold-soft'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="flex flex-col gap-4">
            <ButtonLink href="#contact" size="lg" onClick={navigateFromMenu}>
              Изпрати запитване
            </ButtonLink>
            <ButtonLink href={site.contact.phoneHref} variant="outline" size="lg">
              <Phone className="size-4" aria-hidden="true" />
              {site.contact.phoneDisplay}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  )
}
