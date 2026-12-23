import Image from 'next/image'
import { Reveal } from './reveal'

const steps = [
  {
    name: 'Keşif',
    time: '1. Hafta',
    body: 'Pazarınızı, rakiplerinizi ve iç süreçlerinizi tararız. Paranın nereden sızdığını ve en hızlı kazancın nerede olduğunu çıkarırız.',
  },
  {
    name: 'Strateji',
    time: '2. Hafta',
    body: 'Size özel AI büyüme haritası. Hangi hamle, hangi sırayla, hangi geri dönüşle. Her adımın hedef rakamı baştan bellidir.',
  },
  {
    name: 'İnşa',
    time: '3–6. Hafta',
    body: 'Sistemleri kurarız: içerik motorları, AI influencer, akıllı site, otomasyonlar. Siz işinize odaklanırken makine çalışmaya başlar.',
  },
  {
    name: 'Av',
    time: 'Sürekli',
    body: 'Veri geldikçe keskinleşiriz. Kazananı ölçekler, kaybedeni keseriz. Her ay şeffaf rapor, her ay yeni bir pazar payı.',
  },
]

export function Protocol() {
  return (
    <section id="protokol" className="relative scroll-mt-24 border-t">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Av Protokolü</p>
              <h2 className="mt-6 font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
                Dört adım. Sıfır belirsizlik.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground text-pretty">
                Uzun toplantılar, bitmeyen sunumlar yok. İlk sonuçları 30 gün içinde görmeye başlarsınız.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border">
                <Image
                  src="/images/studio.png"
                  alt="Altın tonlarında veri panosu gösteren monitör ve pirinç masa lambasıyla karanlık çalışma alanı"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="flex flex-col lg:col-span-7">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 80} className="border-t py-10 first:border-t-0 first:pt-0 md:py-14">
              <div className="flex items-baseline justify-between gap-6">
                <div className="flex items-baseline gap-5">
                  <span className="font-serif text-xl text-gold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-4xl md:text-5xl">{s.name}</h3>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] whitespace-nowrap text-muted-foreground">{s.time}</span>
              </div>
              <p className="mt-5 max-w-xl pl-10 leading-relaxed text-muted-foreground text-pretty md:pl-11">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
