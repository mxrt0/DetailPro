import { Expand } from 'lucide-react'
import { useState } from 'react'
import { galleryCategories, galleryItems } from '../../config/gallery'
import type { GalleryCategory } from '../../types'
import { Container } from '../ui/Container'
import { Photo } from '../ui/Photo'
import { SectionHeader } from '../ui/SectionHeader'
import { BeforeAfter } from './BeforeAfter'
import { Lightbox } from './Lightbox'

type Filter = GalleryCategory | 'all'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Всички' },
  ...(Object.entries(galleryCategories) as [GalleryCategory, string][]).map(([id, label]) => ({ id, label })),
]

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const visible = filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter)

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          id="gallery-title"
          title="От студиото"
          lead="Корекция на лака, керамична защита, интериор и екстериор. Отворете снимка, за да я разгледате в цял размер."
        />

        <div role="group" aria-label="Филтър по категория" className="-mx-5 mb-8 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`h-10 rounded-[3px] border px-4 text-[0.95rem] whitespace-nowrap transition-colors duration-300 ${
                  filter === item.id
                    ? 'border-gold bg-gold/10 text-gold-soft'
                    : 'border-line text-mist hover:border-paper/40 hover:text-paper'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-2 sm:auto-rows-[220px] sm:gap-3 md:grid-cols-3 lg:auto-rows-[250px] lg:grid-cols-4">
          {visible.map((item, index) => (
            <li key={item.image.id} className={item.featured ? 'col-span-2 row-span-2' : item.wide ? 'lg:col-span-2' : ''}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group relative block size-full overflow-hidden bg-graphite"
              >
                <Photo
                  image={item.image}
                  sizes={
                    item.featured || item.wide
                      ? '(min-width: 1024px) 50vw, 100vw'
                      : '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'
                  }
                  widths={[400, 640, 960, 1280]}
                  className="size-full transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-night/85 via-night/10 to-transparent p-4 text-left opacity-100 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
                  <span className="text-sm leading-snug text-paper sm:text-[0.95rem]">{item.caption}</span>
                  <Expand aria-hidden="true" className="hidden size-4 shrink-0 text-gold [@media(hover:hover)]:block" />
                </span>
                <span className="sr-only">Отвори снимката в цял размер</span>
              </button>
            </li>
          ))}
        </ul>

        <BeforeAfter />
      </Container>

      <Lightbox items={visible} index={openIndex} onChange={setOpenIndex} />
    </section>
  )
}
