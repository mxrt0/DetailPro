import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeaderProps = {
  id: string
  title: string
  lead?: ReactNode
  aside?: ReactNode
}

export function SectionHeader({ id, title, lead, aside }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <div className="max-w-2xl">
        <div className="mb-6 h-px w-12 bg-gold" aria-hidden="true" />
        <h2 id={id} className="text-title font-semibold">
          {title}
        </h2>
        {lead && <p className="mt-5 max-w-xl text-lg text-mist">{lead}</p>}
      </div>
      {aside}
    </Reveal>
  )
}
