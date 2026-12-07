import type { InquiryTopicId } from '../types'
import { packages } from './packages'
import { services } from './services'

export type InquiryTopic = {
  id: InquiryTopicId
  label: string
  group: 'Услуги' | 'Пакети' | 'Друго'
}

export const inquiryTopics: InquiryTopic[] = [
  ...services.map((service) => ({ id: service.id, label: service.title, group: 'Услуги' as const })),
  ...packages.map((pkg) => ({ id: pkg.id, label: `Пакет „${pkg.name}“`, group: 'Пакети' as const })),
  { id: 'other', label: 'Друго / не съм сигурен', group: 'Друго' },
]

export function topicLabel(id: InquiryTopicId | '') {
  return inquiryTopics.find((topic) => topic.id === id)?.label ?? ''
}
