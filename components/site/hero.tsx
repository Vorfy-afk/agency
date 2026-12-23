import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { SpotCounter } from './spot-counter'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="flex flex-col justify-center lg:col-span-7">
          <Reveal>
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              Yeni Nesil AI Ajansı
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-8 font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl xl:text-8xl">
              Rakipleriniz yapay zekâyı <em className="text-muted-foreground">konuşuyor.</em>
              <br />
              Siz onunla <em className="text-gold-gradient">avlanın.</em>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Vorfy size hizmet satmaz. Pazarınızdaki boşlukları bulur, yapay zekâyla doldurur ve markanızı
              rakiplerinizin ulaşamayacağı bir hıza taşır. Siz uyurken çalışan bir büyüme makinesi.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="/basvuru"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:bg-gold-soft"
              >
                AI Fırsat Haritamı İste
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#maliyet"
                className="group inline-flex items-center justify-center gap-2 px-2 py-4 text-sm text-foreground"
              >
                Beklemenin bedelini hesapla
                <ArrowDownRight className="size-4 text-gold transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={480}>
            <p className="mt-10 text-sm text-muted-foreground">
              <span className="text-foreground">Her ay yalnızca 6 markayla</span> çalışıyoruz. Ocak 2027 için{' '}
              <SpotCounter /> yer kaldı.
            </p>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={200} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border">
              <Image
                src="/images/hero.png"
                alt="Altın damarlarla kaplı siyah obsidyen insan yüzü heykeli"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="animate-slow-zoom object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <p className="max-w-[16rem] font-serif text-2xl leading-tight text-foreground italic text-balance">
                  {'"Kırılan yerden altın akar."'}
                </p>
                <span className="text-xs uppercase tracking-[0.25em] text-gold">Vorfy · 2027</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
