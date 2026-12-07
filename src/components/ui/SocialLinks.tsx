import type { ReactNode } from 'react'
import { site } from '../../config/site'
import type { SocialNetwork } from '../../types'

const paths: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  tiktok: <path d="M14 3c.4 2.6 2.2 4.4 5 4.7v3.2a8.3 8.3 0 0 1-5-1.6V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3z" />,
}

export function SocialIcon({ network, className = 'size-5' }: { network: SocialNetwork; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[network]}
    </svg>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {site.social.map((link) => (
        <li key={link.network}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} в ${link.label}`}
            className="grid size-11 place-items-center rounded-[3px] border border-line text-mist transition-colors duration-300 hover:border-gold hover:text-gold-soft"
          >
            <SocialIcon network={link.network} />
          </a>
        </li>
      ))}
    </ul>
  )
}
