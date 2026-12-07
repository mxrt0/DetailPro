import { site } from '../../config/site'

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M16 3 29 16 16 29 3 16Z" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
      <path d="M10 16h12" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="size-7 text-paper" />
      <span className="font-display text-lg font-semibold tracking-[-0.01em]">{site.name}</span>
    </span>
  )
}
