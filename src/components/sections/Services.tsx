import { ArrowUpRight } from 'lucide-react'
import { servicePrices } from '../../config/prices'
import { services } from '../../config/services'
import { site } from '../../config/site'
import { useInquiry } from '../../context/inquiry'
import { formatPrice } from '../../lib/format'
import type { Service } from '../../types'
import { Container } from '../ui/Container'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { setTopic } = useInquiry()
  return (
    <Reveal as="li" delay={(index % 3) * 90} className="flex">
      <article className="group flex w-full flex-col border border-line bg-coal transition-colors duration-500 hover:border-gold/50">
        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
          <Photo
            image={service.image}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            widths={[480, 768, 1080]}
            className="size-full transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-lg leading-snug font-medium">{service.title}</h3>
          <p className="mt-3 flex-1 text-[0.975rem] leading-relaxed text-mist">{service.description}</p>
          <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5">
            <p className="text-sm text-mist">
              от <span className="font-display text-lg font-medium text-paper">{formatPrice(servicePrices[service.id])}</span>
            </p>
            <a
              href="#contact"
              onClick={() => setTopic(service.id)}
              className="inline-flex items-center gap-1.5 py-2 text-[0.95rem] font-medium text-gold transition-colors hover:text-gold-soft"
            >
              Запитване
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">за {service.title.toLowerCase()}</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="services-title"
          title="Грижа за всяка повърхност"
          lead="От редовното измиване до корекция на лака и керамична защита. Всяка услуга се изпълнява ръчно и според състоянието на конкретния автомобил."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
        {site.demoMode && (
          <p className="mt-8 text-sm text-mist">
            Цените са примерни и служат за демонстрация. Окончателната цена зависи от размера и състоянието на автомобила.
          </p>
        )}
      </Container>
    </section>
  )
}
