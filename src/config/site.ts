import type { NavItem, OpeningHours, SocialLink } from '../types'

export const site = {
  name: 'DetailPro',
  tagline: 'Студио за детайлинг и защита на автомобили',
  description:
    'Професионално почистване, полиране и защита на автомобили. Работим внимателно, с подходящите продукти и с ясна цел — безупречен завършек.',
  demoMode: true,
  contact: {
    phoneDisplay: '+359 000 000 000',
    phoneHref: 'tel:+359000000000',
    email: 'studio@detailpro.example',
    street: 'ул. „Примерна“ 12',
    city: 'София',
    postalCode: '1000',
    mapQuery: 'София, България',
    mapEmbedUrl: '',
  },
  hours: [
    { days: 'Понеделник – Петък', hours: '09:00 – 19:00' },
    { days: 'Събота', hours: '10:00 – 16:00' },
    { days: 'Неделя', hours: 'Почивен ден' },
  ] satisfies OpeningHours[],
  social: [
    { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { network: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/' },
  ] satisfies SocialLink[],
} as const

export const navigation: NavItem[] = [
  { label: 'Начало', href: '#home' },
  { label: 'Услуги', href: '#services' },
  { label: 'Цени', href: '#pricing' },
  { label: 'Галерия', href: '#gallery' },
  { label: 'За нас', href: '#about' },
  { label: 'Контакти', href: '#contact' },
]

export const fullAddress = `${site.contact.street}, ${site.contact.postalCode} ${site.contact.city}`

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapQuery)}`
