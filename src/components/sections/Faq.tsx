import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { faq } from '../../config/content'
import type { FaqItem } from '../../types'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

function FaqEntry({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`
  return (
    <li className="border-b border-line">
      <h3 className="font-sans text-base tracking-normal">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium transition-colors hover:text-gold-soft"
        >
          {item.question}
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center border transition-all duration-500 ease-out-soft ${
              open ? 'rotate-45 border-gold text-gold' : 'border-line text-mist group-hover:border-gold/60'
            }`}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-out-soft ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pr-12 pb-7 leading-relaxed text-mist">{item.answer}</p>
        </div>
      </div>
    </li>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <section aria-labelledby="faq-title" className="border-t border-line bg-coal py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="mb-6 h-px w-12 bg-gold" aria-hidden="true" />
          <h2 id="faq-title" className="text-title font-semibold">
            Често задавани въпроси
          </h2>
          <p className="mt-5 text-lg text-mist">Не намирате отговор? Пишете ни и ще ви отговорим лично.</p>
          <ButtonLink href="#contact" variant="outline" className="mt-8">
            Задай въпрос
          </ButtonLink>
        </Reveal>
        <Reveal as="ul" delay={120} className="border-t border-line lg:col-span-8">
          {faq.map((item, index) => (
            <FaqEntry
              key={item.question}
              item={item}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
