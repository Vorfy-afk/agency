'use client'

import { useActionState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { submitApplication, type ApplicationState } from '@/app/basvuru/actions'
import { BUDGETS, SERVICES, TIMELINES } from '@/app/basvuru/services'

const initialState: ApplicationState = { status: 'idle' }

const fieldClass =
  'w-full rounded-2xl border border-border bg-background px-5 py-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30 aria-invalid:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-sm text-destructive">
      {message}
    </p>
  )
}

function SelectField({
  id,
  name,
  label,
  placeholder,
  options,
  defaultValue,
  error,
}: {
  id: string
  name: string
  label: string
  placeholder: string
  options: readonly string[]
  defaultValue?: string
  error?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-foreground">
        {label} <span className="text-gold" aria-hidden="true">*</span>
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required
          defaultValue={defaultValue ?? ''}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClass} appearance-none pr-12`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

export function ApplicationForm() {
  const [state, formAction, pending] = useActionState(submitApplication, initialState)
  const errors = state.errors ?? {}
  const values = state.values

  if (state.status === 'success') {
    return (
      <div role="status" className="success-panel rounded-3xl border border-gold/30 bg-card p-8 text-center md:p-12">
        <div className="success-mark mx-auto" aria-hidden="true">
          <span className="success-ring" />
          <svg viewBox="0 0 52 52" className="success-check">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27.5 22.5 35 37 18" />
          </svg>
        </div>
        <p className="success-copy mt-8 text-xs uppercase tracking-[0.3em] text-gold">Talebiniz alındı</p>
        <p className="success-copy success-copy-delay mt-4 font-serif text-3xl text-foreground text-balance md:text-4xl">
          Size en kısa sürede değerlendirip arayacağız.
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      noValidate
      className="flex flex-col gap-6 rounded-3xl border border-gold/30 bg-card p-6 md:p-10"
      key={state.message ?? 'form'}
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="project" className="text-sm text-foreground">
          Proje adı <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="project"
          name="project"
          type="text"
          required
          maxLength={120}
          placeholder="Örn: ABC Teknoloji"
          defaultValue={values?.project}
          aria-invalid={errors.project ? true : undefined}
          aria-describedby={errors.project ? 'project-error' : undefined}
          className={fieldClass}
        />
        <FieldError id="project-error" message={errors.project} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm text-foreground">
          Yetkili adı soyadı <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          placeholder="Adınız ve soyadınız"
          defaultValue={values?.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={fieldClass}
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm text-foreground">
          E-posta <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="ornek@firma.com"
          inputMode="email"
          defaultValue={values?.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={fieldClass}
        />
        <FieldError id="email-error" message={errors.email} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="phone" className="text-sm text-foreground">
          Telefon <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          maxLength={20}
          autoComplete="tel"
          placeholder="+90 5XX XXX XX XX"
          inputMode="tel"
          defaultValue={values?.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          className={fieldClass}
        />
        <FieldError id="phone-error" message={errors.phone} />
      </div>

      <SelectField
        id="service"
        name="service"
        label="Hizmet türü"
        placeholder="Hizmet türü seçin"
        options={SERVICES}
        defaultValue={values?.service}
        error={errors.service}
      />
      <SelectField
        id="budget"
        name="budget"
        label="Tahmini bütçe"
        placeholder="Tahmini bütçe seçin"
        options={BUDGETS}
        defaultValue={values?.budget}
        error={errors.budget}
      />
      <SelectField
        id="timeline"
        name="timeline"
        label="Hedef süre"
        placeholder="Hedef süre seçin"
        options={TIMELINES}
        defaultValue={values?.timeline}
        error={errors.timeline}
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="summary" className="text-sm text-foreground">
          Proje özeti <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <textarea
          id="summary"
          name="summary"
          required
          rows={7}
          maxLength={5000}
          placeholder="Projenizi kısaca anlatın"
          defaultValue={values?.summary}
          aria-invalid={errors.summary ? true : undefined}
          aria-describedby={errors.summary ? 'summary-error' : undefined}
          className={`${fieldClass} resize-y leading-relaxed`}
        />
        <FieldError id="summary-error" message={errors.summary} />
      </div>

      <div className="rounded-2xl border border-border bg-background px-5 py-5 text-sm leading-relaxed text-muted-foreground">
        <p className="text-foreground">KVKK Aydınlatma Metni</p>
        <p className="mt-3">
          Vorfy, teklif talebinizi değerlendirmek için proje adı, yetkili adı soyadı, e-posta, telefon, hizmet türü,
          tahmini bütçe, hedef süre ve proje özeti bilgilerinizi 6698 sayılı Kişisel Verilerin Korunması Kanunu
          kapsamında işler. Bu veriler yalnızca teklif hazırlığı ve sizinle iletişim için kullanılır; yasal
          zorunluluklar dışında üçüncü kişilerle paylaşılmaz.
        </p>
        <label htmlFor="consent" className="mt-4 flex items-start gap-3 text-foreground">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            defaultChecked={values?.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 size-4 shrink-0 accent-gold"
          />
          <span>Kişisel verilerimin yukarıdaki aydınlatma kapsamında işlenmesini kabul ediyorum.</span>
        </label>
        <div className="mt-2">
          <FieldError id="consent-error" message={errors.consent} />
        </div>
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center justify-center gap-3 self-start rounded-full bg-gold px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {pending ? 'Gönderiliyor…' : 'Teklif talebini gönder'}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  )
}
