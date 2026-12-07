import { approach } from '../../config/content'
import { aboutImage } from '../../config/images'
import { Container } from '../ui/Container'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-coal py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="mb-6 h-px w-12 bg-gold" aria-hidden="true" />
              <h2 id="about-title" className="text-title font-semibold">
                Подход, в който няма бързане
              </h2>
              <p className="mt-5 max-w-md text-lg text-mist">
                Детайлингът е занаят на търпението. Затова работим с малко автомобили наведнъж и с ясното намерение
                всеки от тях да излезе от студиото в по-добро състояние, отколкото е влязъл.
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-10 aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
              <Photo
                image={aboutImage}
                sizes="(min-width: 1024px) 40vw, 100vw"
                widths={[480, 768, 1080, 1440]}
                className="size-full"
              />
            </Reveal>
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7 lg:self-center">
          {approach.map(({ title, text, icon: Icon }, index) => (
            <Reveal as="li" key={title} delay={index * 60} className="flex gap-6 py-8 sm:gap-8 sm:py-10">
              <Icon aria-hidden="true" strokeWidth={1.4} className="mt-1 size-7 shrink-0 text-gold" />
              <div>
                <h3 className="text-lg font-medium sm:text-xl">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-mist">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
