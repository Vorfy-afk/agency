import { headers } from 'next/headers'

const TO = 'support@vorfy.com.tr'

type ApplicationEmail = {
  project: string
  name: string
  email: string
  phone: string
  service: string
  budget: string
  timeline: string
  summary: string
}

type FormSubmitResponse = {
  success?: boolean | string
  message?: string
}

function requestOrigin(headerStore: Headers) {
  const origin = headerStore.get('origin')
  if (origin) return origin
  const referer = headerStore.get('referer')
  if (referer) {
    try {
      return new URL(referer).origin
    } catch {
      return referer
    }
  }
  return 'http://localhost:3000'
}

export async function sendApplicationEmail(values: ApplicationEmail) {
  const origin = requestOrigin(await headers())
  const response = await fetch(`https://formsubmit.co/ajax/${TO}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: origin,
      Referer: `${origin}/basvuru`,
    },
    signal: AbortSignal.timeout(90_000),
    body: JSON.stringify({
      _subject: `Yeni teklif talebi: ${values.project}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: values.email,
      'Proje adı': values.project,
      'Yetkili adı soyadı': values.name,
      'E-posta': values.email,
      Telefon: values.phone,
      'Hizmet türü': values.service,
      'Tahmini bütçe': values.budget,
      'Hedef süre': values.timeline,
      'Proje özeti': values.summary,
    }),
  })

  const data = (await response.json()) as FormSubmitResponse
  const delivered = data.success === true || data.success === 'true'
  const awaitingActivation = typeof data.message === 'string' && /activ/i.test(data.message)

  if (!response.ok || (!delivered && !awaitingActivation)) {
    throw new Error(data.message || 'Form gönderilemedi.')
  }
}
