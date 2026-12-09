import { Check, Info } from 'lucide-react'
import { packageName, packages } from '../../config/packages'
import { packagePrices } from '../../config/prices'
import { useInquiry } from '../../context/inquiry'
import { formatPrice } from '../../lib/format'
import type { PricingPackage } from '../../types'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

function PackageCard({ pkg, index }: { pkg: PricingPackage; index: number }) {
  const { setTopic } = useInquiry()
  const titleId = `package-${pkg.id}`
  return (
    <Reveal as="li" delay={index * 100} className="flex">
      <article
        aria-labelledby={titleId}
        className={`relative flex w-full flex-col border p-7 sm:p-9 ${
          pkg.recommended ? 'border-gold/60 bg-graphite' : 'border-line bg-coal'
        }`}
      >
        {pkg.recommended && (
          <>
            <div aria-hidden="true" className="absolute inset-x-0 -top-px h-0.5 bg-gold" />
            <p className="absolute top-0 right-7 -translate-y-1/2 border border-gold/60 bg-night px-3 py-1 text-xs font-medium text-gold-soft sm:right-9">
              Най-често избиран
            </p>
          </>
        )}
        <h3 id={titleId} className="text-xl font-semibold">
          {pkg.name}
        </h3>
        <p className="mt-3 min-h-[3.3em] leading-relaxed text-mist">{pkg.description}</p>
        <p className="mt-7 flex items-baseline gap-2 border-y border-line py-6">
          <span className="text-sm text-mist">от</span>
          <span className="font-display text-4xl font-medium tracking-tight">{formatPrice(packagePrices[pkg.id])}</span>
        </p>
        <p className="mt-7 font-medium text-gold-soft">
          {pkg.includes ? `Всичко от „${packageName(pkg.includes)}“, плюс:` : 'Включва:'}
        </p>
        <ul className="mt-4 flex-1 space-y-3.5">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-[0.975rem] leading-snug">
              <Check aria-hidden="true" strokeWidth={1.8} className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="text-paper/90">{feature}</span>
            </li>
          ))}
        </ul>
        <ButtonLink
          href="#inquiry-form"
          onClick={() => setTopic(pkg.id)}
          variant={pkg.recommended ? 'primary' : 'outline'}
          className="mt-9 w-full"
          aria-label={`Избери пакет „${pkg.name}“`}
        >
          Избери пакета
        </ButtonLink>
      </article>
    </Reveal>
  )
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="pricing-title"
          title="Пакети и цени"
          lead="Три пакета за най-честите нужди. Ако търсите нещо различно, ще съставим индивидуална оферта след оглед."
        />
        <ul className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </ul>
        <p className="mt-10 flex max-w-3xl gap-3 text-[0.95rem] leading-relaxed text-mist">
          <Info aria-hidden="true" strokeWidth={1.8} className="mt-1 size-4 shrink-0 text-gold" />
          <span>
            Посочените цени са примерни и са за лек автомобил със средни размери. Крайната цена се определя според
            размера, състоянието и индивидуалните нужди на автомобила.
          </span>
        </p>
      </Container>
    </section>
  )
}
