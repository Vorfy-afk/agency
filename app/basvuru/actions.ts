'use server'

import { after } from 'next/server'
import { sendApplicationEmail } from './mail'
import { BUDGETS, SERVICES, TIMELINES } from './services'

export type ApplicationValues = {
  project: string
  name: string
  email: string
  phone: string
  service: string
  budget: string
  timeline: string
  summary: string
  consent: boolean
}

export type ApplicationState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<keyof ApplicationValues, string>>
  values?: ApplicationValues
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^(?:\+90|0)?[\s-]*5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/

function includes(options: readonly string[], value: string) {
  return options.includes(value)
}

export async function submitApplication(_prev: ApplicationState, formData: FormData): Promise<ApplicationState> {
  const values: ApplicationValues = {
    project: String(formData.get('project') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    service: String(formData.get('service') ?? '').trim(),
    budget: String(formData.get('budget') ?? '').trim(),
    timeline: String(formData.get('timeline') ?? '').trim(),
    summary: String(formData.get('summary') ?? '').trim(),
    consent: formData.get('consent') === 'on',
  }

  const errors: ApplicationState['errors'] = {}
  if (values.project.length < 2 || values.project.length > 120) errors.project = 'Lütfen proje adını girin.'
  if (values.name.length < 2 || values.name.length > 120) errors.name = 'Lütfen yetkili adı ve soyadını girin.'
  if (!EMAIL_RE.test(values.email) || values.email.length > 254) errors.email = 'Geçerli bir e-posta adresi girin.'
  if (!PHONE_RE.test(values.phone)) errors.phone = 'Geçerli bir telefon numarası girin.'
  if (!includes(SERVICES, values.service)) errors.service = 'Lütfen bir hizmet türü seçin.'
  if (!includes(BUDGETS, values.budget)) errors.budget = 'Lütfen tahmini bütçeyi seçin.'
  if (!includes(TIMELINES, values.timeline)) errors.timeline = 'Lütfen hedef süreyi seçin.'
  if (values.summary.length < 10 || values.summary.length > 5000)
    errors.summary = 'Proje özetini en az 10 karakterle yazın.'
  if (!values.consent) errors.consent = 'Devam etmek için kişisel veri onayını işaretleyin.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Lütfen işaretli alanları kontrol edin.', errors, values }
  }

  const delivery = sendApplicationEmail(values)
  const outcome = await Promise.race([
    delivery.then(
      () => 'sent' as const,
      () => 'failed' as const,
    ),
    new Promise<'slow'>((resolve) => {
      setTimeout(() => resolve('slow'), 900)
    }),
  ])

  if (outcome === 'failed') {
    return {
      status: 'error',
      message: 'Talebiniz gönderilemedi. Lütfen biraz sonra tekrar deneyin.',
      values,
    }
  }

  if (outcome === 'slow') {
    after(async () => {
      try {
        await delivery
      } catch (error) {
        console.error('Teklif e-postası gönderilemedi.', error)
      }
    })
  }

  return { status: 'success', values }
}
