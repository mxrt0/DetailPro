import type { LucideIcon } from 'lucide-react'

export type ImageAsset = {
  id: string
  alt: string
  position?: string
}

export type ServiceId = 'exterior' | 'interior' | 'polishing' | 'ceramic' | 'leather' | 'full'

export type PackageId = 'basic' | 'complete' | 'premium'

export type InquiryTopicId = ServiceId | PackageId | 'other'

export type Service = {
  id: ServiceId
  title: string
  description: string
  image: ImageAsset
}

export type PricingPackage = {
  id: PackageId
  name: string
  description: string
  includes?: PackageId
  features: string[]
  recommended?: boolean
}

export type Feature = {
  title: string
  text: string
  icon: LucideIcon
}

export type ProcessStep = {
  title: string
  text: string
}

export type Testimonial = {
  quote: string
  author: string
  service: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type GalleryCategory = 'correction' | 'exterior' | 'interior' | 'ceramic'

export type GalleryItem = {
  image: ImageAsset
  category: GalleryCategory
  caption: string
  featured?: boolean
  wide?: boolean
}

export type NavItem = {
  label: string
  href: `#${string}`
}

export type OpeningHours = {
  days: string
  hours: string
}

export type SocialNetwork = 'facebook' | 'instagram' | 'tiktok'

export type SocialLink = {
  network: SocialNetwork
  label: string
  url: string
}
