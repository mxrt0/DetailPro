import { topicLabel } from '../config/inquiry'
import { site } from '../config/site'
import type { InquiryTopicId } from '../types'

export type InquiryData = {
  name: string
  phone: string
  email: string
  topic: InquiryTopicId | ''
  message: string
  consent: boolean
}

export type InquiryField = keyof InquiryData

export type InquiryErrors = Partial<Record<InquiryField, string>>

const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim() ?? ''

export const isInquiryConfigured = endpoint.length > 0

export function validateInquiry(data: InquiryData): InquiryErrors {
  const errors: InquiryErrors = {}
  const phoneDigits = data.phone.replace(/\D/g, '')

  if (data.name.trim().length < 2) errors.name = 'Въведете името си.'
  if (!data.phone.trim()) errors.phone = 'Въведете телефонен номер, на който да ви се обадим.'
  else if (!/^[+\d][\d\s()/-]*$/.test(data.phone.trim()) || phoneDigits.length < 9 || phoneDigits.length > 15)
    errors.phone = 'Въведете валиден телефонен номер, например 0888 123 456.'
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim()))
    errors.email = 'Въведете валиден имейл адрес или оставете полето празно.'
  if (!data.topic) errors.topic = 'Изберете услуга или „Друго“.'
  if (data.message.trim().length > 2000) errors.message = 'Съобщението трябва да е до 2000 знака.'
  if (!data.consent) errors.consent = 'Необходимо е съгласие за обработка на данните, за да отговорим на запитването.'

  return errors
}

export async function sendInquiry(data: InquiryData) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      service: topicLabel(data.topic),
      message: data.message.trim(),
    }),
  })
  if (!response.ok) throw new Error(`Inquiry request failed with status ${response.status}`)
}

export function inquiryMailto(data: InquiryData) {
  const subject = `Запитване: ${topicLabel(data.topic) || 'детайлинг'}`
  const lines = [`Име: ${data.name.trim()}`, `Телефон: ${data.phone.trim()}`]
  if (data.email.trim()) lines.push(`Имейл: ${data.email.trim()}`)
  lines.push(`Услуга: ${topicLabel(data.topic)}`, '', data.message.trim())
  const body = lines.join('\n')
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
