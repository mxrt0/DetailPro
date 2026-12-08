import type { ReactNode } from 'react'

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  className?: string
  children: ReactNode
}

export const controlClass =
  'block w-full rounded-[3px] border bg-night px-4 text-paper placeholder:text-mist/80 transition-colors duration-300 hover:border-paper/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold aria-[invalid=true]:border-red-400/80'

export function Field({ id, label, error, hint, optional, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-[0.95rem] font-medium">
        {label}
        {optional && <span className="text-sm font-normal text-mist">по желание</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-mist">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}
