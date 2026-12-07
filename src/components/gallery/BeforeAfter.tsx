import { MoveHorizontal } from 'lucide-react'
import { useState } from 'react'
import { beforeAfterImage } from '../../config/images'
import { site } from '../../config/site'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'

export function BeforeAfter() {
  const [position, setPosition] = useState(50)

  return (
    <Reveal className="mt-20 grid items-center gap-10 border-t border-line pt-16 sm:mt-24 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <h3 className="text-2xl font-semibold sm:text-3xl">Преди и след</h3>
        <p className="mt-4 leading-relaxed text-mist">
          Плъзнете линията, за да сравните лака преди и след корекция. Помътняването, фините драскотини и
          холограмите отнемат дълбочината на цвета — полирането я връща.
        </p>
        {site.demoMode && (
          <p className="mt-4 text-sm text-mist/80">
            Визуализацията е примерна. В реалния сайт тук се показват снимки преди и след от работата на студиото.
          </p>
        )}
      </div>

      <div className="relative aspect-[4/3] overflow-hidden border border-line select-none sm:aspect-[16/10] lg:col-span-8">
        <Photo
          image={beforeAfterImage}
          sizes="(min-width: 1024px) 60vw, 100vw"
          widths={[768, 1080, 1440]}
          className="absolute inset-0 size-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Photo
            image={{ ...beforeAfterImage, alt: '' }}
            sizes="(min-width: 1024px) 60vw, 100vw"
            widths={[768, 1080, 1440]}
            className="absolute inset-0 size-full [filter:saturate(0.45)_contrast(0.72)_brightness(0.82)_blur(0.6px)]"
          />
          <div className="absolute inset-0 bg-[#9a9590]/20 mix-blend-screen" />
        </div>

        <span className="absolute top-4 left-4 bg-night/75 px-3 py-1.5 text-sm backdrop-blur">Преди</span>
        <span className="absolute top-4 right-4 bg-night/75 px-3 py-1.5 text-sm backdrop-blur">След</span>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-gold" />
          <div className="absolute top-1/2 left-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-gold bg-night/90 text-gold">
            <MoveHorizontal className="size-5" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Сравнение преди и след"
          aria-valuetext={`${position}% преди`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
    </Reveal>
  )
}
