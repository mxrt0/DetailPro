import { heroImage } from '../../config/images'
import { site } from '../../config/site'
import { unsplashSrcSet, unsplashUrl } from '../../lib/images'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-black pb-16 sm:pb-20 lg:flex lg:min-h-[max(620px,100svh)] lg:items-center lg:pt-18 lg:pb-14"
    >
      <div className="relative -z-10 -ml-[6%] aspect-[16/10] w-[112%] lg:absolute lg:top-[53%] lg:right-[-8%] lg:ml-0 lg:w-[72%] lg:-translate-y-1/2">
        <img
          src={unsplashUrl(heroImage.id, 1920)}
          srcSet={unsplashSrcSet(heroImage.id, [768, 1080, 1440, 1920, 2560])}
          sizes="(min-width: 1024px) 72vw, 112vw"
          alt={heroImage.alt}
          fetchPriority="high"
          decoding="sync"
          className="size-full object-cover brightness-[1.35] contrast-[1.08]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#000,transparent_22%,transparent_74%,#000)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[linear-gradient(to_right,#000_4%,rgb(0_0_0/0.72)_20%,rgb(0_0_0/0.25)_36%,transparent_50%)] lg:block"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-night),transparent_14%)]"
      />

      <Container className="relative -mt-[14%] lg:mt-0">
        <div className="max-w-4xl">
          <div aria-hidden="true" className="mb-7 h-px w-40 origin-left animate-sweep bg-gold sm:w-56 lg:mb-8" />
          <h1 id="hero-title" className="animate-rise text-display font-semibold [animation-delay:150ms]">
            <span className="block">Всеки детайл</span>
            <span className="block">има значение.</span>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-lg text-paper/80 [animation-delay:350ms] sm:text-xl sm:leading-relaxed lg:mt-7 lg:max-w-md">
            {site.description}
          </p>
          <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:550ms] sm:flex-row sm:gap-4 lg:mt-10">
            <ButtonLink href="#contact" size="lg">
              Изпрати запитване
            </ButtonLink>
            <ButtonLink href="#services" size="lg" variant="outline">
              Разгледай услугите
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
