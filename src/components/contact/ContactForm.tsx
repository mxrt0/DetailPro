import { CircleAlert, CircleCheck, Info, LoaderCircle, Mail, PackageCheck, Phone } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { inquiryTopics, type InquiryTopic } from '../../config/inquiry'
import { findPackage } from '../../config/packages'
import { packagePrices } from '../../config/prices'
import { site } from '../../config/site'
import { useInquiry } from '../../context/inquiry'
import { formatPrice } from '../../lib/format'
import {
  inquiryMailto,
  isInquiryConfigured,
  sendInquiry,
  validateInquiry,
  type InquiryData,
  type InquiryErrors,
  type InquiryField,
} from '../../lib/inquiry'
import type { InquiryTopicId } from '../../types'
import { Button, ButtonLink } from '../ui/Button'
import { Field, controlClass } from './Field'

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'

const emptyForm = { name: '', phone: '', email: '', message: '', consent: false }

const topicGroups = inquiryTopics.reduce<Record<string, InquiryTopic[]>>((groups, topic) => {
  ;(groups[topic.group] ??= []).push(topic)
  return groups
}, {})

const fieldOrder: InquiryField[] = ['name', 'phone', 'email', 'topic', 'message', 'consent']

export function ContactForm() {
  const { topic, setTopic } = useInquiry()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState<InquiryData | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const data: InquiryData = { ...form, topic }
  const selectedPackage = findPackage(topic)

  const update = (field: InquiryField, value: string | boolean) => {
    if (field === 'topic') setTopic(value as InquiryTopicId | '')
    else setForm((current) => ({ ...current, [field]: value }))
    if (touched[field]) {
      const next = validateInquiry({ ...data, [field]: value })
      setErrors((current) => ({ ...current, [field]: next[field] }))
    }
    if (status === 'error' || status === 'unconfigured') setStatus('idle')
  }

  const onChange =
    (field: InquiryField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const target = event.target
      update(field, target instanceof HTMLInputElement && target.type === 'checkbox' ? target.checked : target.value)
    }

  const onBlur = (field: InquiryField) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors((current) => ({ ...current, [field]: validateInquiry(data)[field] }))
  }

  const focusStatus = () => requestAnimationFrame(() => statusRef.current?.focus())

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateInquiry(data)
    setErrors(nextErrors)
    setTouched(Object.fromEntries(fieldOrder.map((field) => [field, true])))
    const firstInvalid = fieldOrder.find((field) => nextErrors[field])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    if (!isInquiryConfigured) {
      setSubmitted(data)
      setStatus('unconfigured')
      focusStatus()
      return
    }

    setStatus('submitting')
    try {
      await sendInquiry(data)
      setSubmitted(data)
      setStatus('success')
      setForm(emptyForm)
      setTopic('')
      setTouched({})
    } catch {
      setStatus('error')
    }
    focusStatus()
  }

  const describedBy = (field: InquiryField, hint = false) =>
    errors[field] ? `${field}-error` : hint ? `${field}-hint` : undefined

  if (status === 'success' && submitted) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-gold/50 bg-graphite p-8 outline-none sm:p-10">
        <CircleCheck aria-hidden="true" strokeWidth={1.4} className="size-10 text-gold" />
        <h3 className="mt-6 text-2xl font-semibold">Запитването е изпратено</h3>
        <p className="mt-3 leading-relaxed text-mist">
          Благодарим, {submitted.name.trim().split(' ')[0]}. Ще се свържем с вас на {submitted.phone.trim()} в работното
          време на студиото, за да уточним детайлите и удобен ден.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>
          Ново запитване
        </Button>
      </div>
    )
  }

  return (
    <form
      id="inquiry-form"
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      className="border border-line bg-coal p-6 sm:p-10"
    >
      <h3 id="contact-form-title" className="text-xl font-semibold">
        Изпратете запитване
      </h3>
      <p className="mt-2 text-mist">Полетата без отбелязване „по желание“ са задължителни.</p>

      <div role="status">
        {selectedPackage && (
          <div className="mt-6 flex gap-3 border border-gold/50 bg-gold/5 p-4 sm:px-5">
            <PackageCheck aria-hidden="true" strokeWidth={1.6} className="mt-0.5 size-5 shrink-0 text-gold" />
            <p className="leading-relaxed">
              Избрахте пакет „{selectedPackage.name}“, от {formatPrice(packagePrices[selectedPackage.id])}.{' '}
              <span className="text-mist">Можете да го смените в поле „Услуга“.</span>
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Име" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={onChange('name')}
            onBlur={onBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className={`${controlClass} h-12 border-edge`}
          />
        </Field>
        <Field id="phone" label="Телефон" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0888 123 456"
            value={form.phone}
            onChange={onChange('phone')}
            onBlur={onBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={`${controlClass} h-12 border-edge`}
          />
        </Field>
        <Field id="email" label="Имейл" optional error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={onChange('email')}
            onBlur={onBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={`${controlClass} h-12 border-edge`}
          />
        </Field>
        <Field id="topic" label="Услуга" error={errors.topic}>
          <select
            id="topic"
            name="topic"
            value={topic}
            onChange={onChange('topic')}
            onBlur={onBlur('topic')}
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={describedBy('topic')}
            className={`${controlClass} h-12 appearance-none border-edge bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23a39e95'%20stroke-width='2'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[position:right_1rem_center] bg-no-repeat pr-11`}
          >
            <option value="" disabled>
              Изберете услуга
            </option>
            {Object.entries(topicGroups).map(([group, topics]) => (
              <optgroup key={group} label={group}>
                {topics.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field
          id="message"
          label="Съобщение"
          optional
          error={errors.message}
          hint="Марка и модел, състояние на автомобила, удобни дни за посещение."
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={onChange('message')}
            onBlur={onBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy('message', true)}
            className={`${controlClass} resize-y border-edge py-3`}
          />
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer gap-3 text-[0.95rem] leading-relaxed text-mist">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={onChange('consent')}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-1 size-4.5 shrink-0 cursor-pointer accent-gold"
          />
          <span>
            Съгласен/съгласна съм данните ми да бъдат използвани, за да получа отговор на запитването, съгласно{' '}
            <a href="#privacy" className="text-paper underline decoration-gold/60 underline-offset-4 hover:text-gold-soft">
              политиката за поверителност
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-sm text-red-300">
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 flex gap-3 border border-red-400/40 bg-red-400/5 p-5 outline-none">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-300" />
          <p className="leading-relaxed">
            Запитването не беше изпратено. Опитайте отново след малко или ни се обадете на{' '}
            <a href={site.contact.phoneHref} className="whitespace-nowrap text-gold hover:text-gold-soft">
              {site.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      {status === 'unconfigured' && submitted && (
        <div ref={statusRef} tabIndex={-1} role="status" className="mt-8 border border-gold/40 bg-gold/5 p-5 outline-none sm:p-6">
          <div className="flex gap-3">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold" />
            <div>
              <p className="font-medium">Онлайн изпращането все още не е активно</p>
              <p className="mt-1.5 leading-relaxed text-mist">
                Запитването ви не е изпратено. Можете да го изпратите по имейл — текстът вече е попълнен — или да ни се
                обадите директно.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={inquiryMailto(submitted)}>
              <Mail aria-hidden="true" className="size-4" />
              Изпрати по имейл
            </ButtonLink>
            <ButtonLink href={site.contact.phoneHref} variant="outline">
              <Phone aria-hidden="true" className="size-4" />
              Обади се
            </ButtonLink>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === 'submitting'} className="mt-8 w-full sm:w-auto">
        {status === 'submitting' ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Изпращане…
          </>
        ) : (
          'Изпрати запитване'
        )}
      </Button>
    </form>
  )
}
