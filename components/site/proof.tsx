import { Reveal } from './reveal'

const quotes = [
  {
    quote:
      'Altı ay boyunca "yapay zekâ bizim sektöre uygun değil" dedim. Vorfy ile ilk 45 günde müşteri hizmetleri yükümüzün yarısı otomatiğe bağlandı. Keşke daha önce başlasaydım.',
    name: 'Elif K.',
    role: 'Kurucu, e-ticaret markası',
  },
  {
    quote:
      'Bize bir paket satmadılar. Önce nerede para kaybettiğimizi gösterdiler. Sonra o deliği kapattılar. Ajans değil, ortak gibi çalışıyorlar.',
    name: 'Murat D.',
    role: 'Genel Müdür, B2B üretim',
  },
  {
    quote:
      'AI influencer fikrine şüpheyle yaklaşmıştım. Şimdi markamızın en çok etkileşim alan yüzü o. Ve hiç izin günü yok.',
    name: 'Selin A.',
    role: 'Pazarlama Direktörü, kozmetik',
  },
]

export function Proof() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Avı Kazananlar</p>
          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
            İkna olmak için bize değil, onlara bakın.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 120}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border p-8 md:p-10">
                <blockquote className="font-serif text-2xl leading-snug text-foreground text-pretty">
                  <span className="text-gold" aria-hidden="true">
                    {'“'}
                  </span>
                  {q.quote}
                </blockquote>
                <figcaption className="mt-10 border-t pt-6">
                  <p className="text-sm text-foreground">{q.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{q.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
