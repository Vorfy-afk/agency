import { Plus } from 'lucide-react'
import { Reveal } from './reveal'

const faqs = [
  {
    q: 'Yapay zekâ bizim sektörümüze uygun mu?',
    a: 'Henüz uygun olmayan bir sektör görmedik. Soru "uygun mu" değil, "rakibiniz sizden önce mi kullanacak". İlk analizde sektörünüze özel fırsatları somut olarak gösteriyoruz.',
  },
  {
    q: 'Teknik bilgiye ihtiyacımız var mı?',
    a: 'Hayır. Kurulumdan eğitime, bakımdan raporlamaya her şeyi biz yönetiriz. Siz yalnızca sonuçları ve rakamları izlersiniz.',
  },
  {
    q: 'Neden sadece ayda 6 marka ile çalışıyorsunuz?',
    a: 'Çünkü her projeye kıdemli ekibimiz bizzat dokunur. Hacim değil, sonuç satıyoruz. Bu sınır kaliteyi korumanın tek yolu.',
  },
  {
    q: 'Sonuç alamazsak ne olur?',
    a: 'Her projenin başında ölçülebilir hedefler belirleriz. İlk 90 günde hedeflenen metriğe ulaşamazsak, ulaşana kadar ek ücret almadan çalışmaya devam ederiz.',
  },
  {
    q: 'Fırsat haritasının bir şartı var mı?',
    a: 'Yok. 45 dakikalık görüşmenin sonunda elinizde uygulanabilir bir yol haritası olur. Bizimle devam etmeseniz bile o harita sizindir.',
  },
]

export function Faq() {
  return (
    <section id="sss" className="scroll-mt-24 border-t">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Aklınızdakiler</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-5xl">
            Tereddütlerinizi tek tek kaldıralım.
          </h2>
        </Reveal>

        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group border-b py-6 first:border-t md:py-8" name="faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-2xl leading-snug text-foreground md:text-3xl">{f.q}</span>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-open:rotate-45 group-open:border-gold group-open:bg-gold">
                    <Plus className="size-4 text-gold transition-colors group-open:text-primary-foreground" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground text-pretty">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
