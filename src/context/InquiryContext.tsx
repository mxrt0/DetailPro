import { useMemo, useState, type ReactNode } from 'react'
import type { InquiryTopicId } from '../types'
import { InquiryContext } from './inquiry'

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<InquiryTopicId | ''>('')
  const value = useMemo(() => ({ topic, setTopic }), [topic])
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}
