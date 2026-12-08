import { processSteps } from '../../config/content'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Process() {
  return (
    <section aria-labelledby="process-title" className="border-y border-line bg-coal py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="process-title"
          title="Как работим"
          lead="Четири ясни стъпки от първото запитване до момента, в който получавате автомобила си обратно."
        />
        <div className="relative">
          <div aria-hidden="true" className="absolute top-6 right-0 left-6 hidden h-px bg-line lg:block" />
          <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 110} className="relative flex gap-6 lg:block">
                <span
                  aria-hidden="true"
                  className="relative grid size-12 shrink-0 place-items-center border border-gold/60 bg-coal font-display text-sm font-medium text-gold-soft"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="lg:mt-8 lg:pr-4">
                  <h3 className="text-lg leading-snug font-medium">
                    <span className="sr-only">Стъпка {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-mist">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
