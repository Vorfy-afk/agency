import type { Metadata } from 'next'
import { Nav } from '@/components/site/nav'
import { Footer } from '@/components/site/footer'
import { ApplicationForm } from '@/components/site/application-form'

export const metadata: Metadata = {
  title: 'Projeniz için özel teklif alın — Vorfy',
  description: 'Proje adı, yetkili, iletişim ve kapsam bilgilerinizi paylaşın. Vorfy size özel teklif hazırlasın.',
}

export default function BasvuruPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:px-8 md:pb-36 md:pt-44">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Başvuru</p>
        <h1 className="mt-6 font-serif text-5xl leading-[0.98] tracking-tight text-balance md:text-7xl">
          Projeniz için özel teklif alın
        </h1>
        <div className="mt-12 md:mt-16">
          <ApplicationForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
