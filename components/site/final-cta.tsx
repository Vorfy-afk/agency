import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { SpotCounter } from './spot-counter'

const gets = [
  'Sektörünüze özel AI fırsat haritası',
  'Rakiplerinizin şu an kullandığı AI araçlarının analizi',
  'En hızlı geri dönüş verecek ilk 3 hamle',
  'Tahmini kazanç ve tasarruf hesabı',
]

export function FinalCta() {
  return (
    <section id="basvuru" className="scroll-mt-24 border-t">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-14 rounded-3xl border border-gold/30 bg-card p-8 md:p-14 lg:grid-cols-12 lg:gap-16 lg:p-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">45 Dakika · Şartsız</p>
              <h2 className="mt-6 font-serif text-5xl leading-[0.98] tracking-tight text-balance md:text-7xl">
                Önce değer. <em className="text-gold-gradient">Sonra karar.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground text-pretty">
                Size teklif göndermeden önce, işinize ne kazandırabileceğimizi gösteriyoruz. Görüşmenin sonunda
                elinizde bizimle ya da bizsiz uygulayabileceğiniz somut bir plan olur.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="/basvuru"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-soft"
                >
                  Fırsat Haritamı Ayırt
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="text-sm text-muted-foreground">
                  Ocak 2027 için son <SpotCounter /> yer.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={160}>
              <p className="text-sm text-foreground">Görüşmeden elinizde kalacaklar:</p>
            </Reveal>
            <ul className="mt-6 flex flex-col">
              {gets.map((g, i) => (
                <Reveal as="li" key={g} delay={220 + i * 80} className="flex items-start gap-4 border-t py-5">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  <span className="leading-relaxed text-foreground">{g}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
