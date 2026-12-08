import { heroImages } from '../../config/images'
import { site } from '../../config/site'
import { unsplashSrcSet, unsplashUrl } from '../../lib/images'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(640px,100svh)] items-end overflow-hidden bg-black pt-28 pb-16 sm:pb-20 lg:pb-24"
    >
      <picture>
        <source
          media="(max-width: 1023px) and (orientation: portrait)"
          srcSet={unsplashSrcSet(heroImages.tall.id, [480, 768, 1080, 1440])}
          sizes="100vw"
        />
        <source srcSet={unsplashSrcSet(heroImages.wide.id, [1080, 1440, 1920, 2560])} sizes="100vw" />
        <img
          src={unsplashUrl(heroImages.wide.id, 1920)}
          alt={heroImages.wide.alt}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:object-[center_40%] lg:left-auto lg:w-[78%] lg:object-[center_45%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-night)_2%,rgb(18_19_21/0.78)_30%,rgb(18_19_21/0.05)_62%,rgb(18_19_21/0.45))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,#000_24%,rgb(0_0_0/0.55)_36%,transparent_55%)] md:block max-lg:portrait:hidden"
      />

      <Container>
        <div className="max-w-4xl">
          <div aria-hidden="true" className="mb-8 h-px w-40 origin-left animate-sweep bg-gold sm:w-56" />
          <h1 id="hero-title" className="animate-rise text-display font-semibold [animation-delay:150ms]">
            Всеки детайл има значение.
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg text-paper/80 [animation-delay:350ms] sm:text-xl sm:leading-relaxed">
            {site.description}
          </p>
          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:550ms] sm:flex-row sm:gap-4">
            <ButtonLink href="#contact" size="lg">
              Запази час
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
