import Image from 'next/image'
import { Check } from 'lucide-react'
import { Reveal } from './reveal'

const points = [
  'Markanıza özel yüz, ses ve kişilik',
  'Her gün yayın, her platform, her dil',
  'Gerçek influencer maliyetinin bir kısmı',
  'Tamamen sizin kontrolünüzde, tamamen sizin varlığınız',
]

export function Influencer() {
  return (
    <section className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border">
            <Image
              src="/images/influencer.png"
              alt="Siyah kıyafet ve altın takılarla yapay zekâ ile üretilmiş moda influencer portresi"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full border border-gold/30 bg-background/70 px-3 py-1.5 text-xs text-foreground backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
              Bu kişi gerçek değil
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">AI Influencer</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
              Onu tanımıyorsunuz. Ama müşterileriniz <em className="text-gold-gradient">tanıyacak.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground text-pretty">
              Gerçek bir influencer pahalıdır, sınırlıdır ve bir gün markanızı terk edebilir. Vorfy&apos;nin
              tasarladığı dijital yüzler ise yalnızca sizin için çalışır ve her gün daha güçlü hale gelir.
            </p>
          </Reveal>
          <ul className="mt-10 flex flex-col gap-4">
            {points.map((p, i) => (
              <Reveal as="li" key={p} delay={200 + i * 80} className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/40">
                  <Check className="size-3.5 text-gold" aria-hidden="true" />
                </span>
                <span className="leading-relaxed text-foreground">{p}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
