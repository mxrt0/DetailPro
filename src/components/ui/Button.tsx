import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] font-medium tracking-[0.01em] transition-colors duration-300 ease-out-soft disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-night hover:bg-gold-soft',
  outline: 'border border-paper/25 text-paper hover:border-gold hover:text-gold-soft',
  ghost: 'text-paper hover:text-gold-soft',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-13 px-7 text-base',
}

type StyleProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

function buttonClass({ variant = 'primary', size = 'md', className = '' }: Omit<StyleProps, 'children'>) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </a>
  )
}

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}
