import { createContext, useContext } from 'react'
import type { InquiryTopicId } from '../types'

export type InquiryContextValue = {
  topic: InquiryTopicId | ''
  setTopic: (topic: InquiryTopicId | '') => void
}

export const InquiryContext = createContext<InquiryContextValue | null>(null)

export function useInquiry() {
  const context = useContext(InquiryContext)
  if (!context) throw new Error('useInquiry must be used inside InquiryProvider')
  return context
}
