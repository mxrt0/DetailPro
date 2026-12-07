import { Quote } from 'lucide-react'
import { testimonials } from '../../config/content'
import { site } from '../../config/site'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="testimonials-title"
          title="Какво казват клиентите"
          lead={
            site.demoMode
              ? 'Отзивите по-долу са примерни и показват как ще изглежда секцията. В реалния сайт тук се публикуват мнения на клиенти на студиото.'
              : 'Мнения на клиенти, които са ни поверили автомобилите си.'
          }
        />
        <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {testimonials.map((item, index) => (
            <Reveal as="li" key={item.service} delay={index * 100} className="flex">
              <figure className="flex w-full flex-col border border-line p-7 sm:p-8">
                <Quote aria-hidden="true" strokeWidth={1.2} className="size-7 text-gold" />
                <blockquote className="mt-5 flex-1 leading-relaxed text-paper/90">
                  <p>„{item.quote}“</p>
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="font-medium">{item.author}</p>
                  <p className="mt-0.5 text-sm text-mist">{item.service}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
