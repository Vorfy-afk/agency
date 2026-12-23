'use client'

import { useId, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { RisingAmount } from './rising-amount'

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })

const GROWTH_RATE = 0.14
const HOURLY_VALUE = 900

export function CostOfWaiting() {
  const [revenue, setRevenue] = useState(1_500_000)
  const [hours, setHours] = useState(40)
  const revenueId = useId()
  const hoursId = useId()

  const missedGrowth = revenue * 12 * GROWTH_RATE
  const wastedTime = hours * 52 * HOURLY_VALUE
  const total = missedGrowth + wastedTime
  const perDay = total / 365

  const revenueFill = ((revenue - 100_000) / (10_000_000 - 100_000)) * 100
  const hoursFill = ((hours - 5) / (200 - 5)) * 100

  return (
    <section id="maliyet" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Beklemenin Bedeli</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
              {'"Sonra bakarız" demek, size her gün para kaybettiriyor.'}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground text-pretty">
              Siz karar verirken rakibiniz otomasyonla 7/24 içerik üretiyor, müşteri yakalıyor ve maliyetlerini
              düşürüyor. Rakamlarınızı girin; masada bıraktığınız değeri kendiniz görün.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <div className="rounded-2xl border bg-card p-6 md:p-10">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={revenueId} className="text-sm text-muted-foreground">
                    Aylık ciro
                  </label>
                  <output htmlFor={revenueId} className="shrink-0 whitespace-nowrap font-serif text-2xl text-foreground tabular-nums">
                    {tl.format(revenue)}
                  </output>
                </div>
                <input
                  id={revenueId}
                  type="range"
                  min={100_000}
                  max={10_000_000}
                  step={50_000}
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  onInput={(e) => setRevenue(Number(e.currentTarget.value))}
                  style={{ '--fill': `${revenueFill}%` } as React.CSSProperties}
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={hoursId} className="text-sm text-muted-foreground">
                    Ekibinizin haftalık tekrar eden manuel işi
                  </label>
                  <output htmlFor={hoursId} className="shrink-0 whitespace-nowrap font-serif text-2xl text-foreground tabular-nums">
                    {hours} saat
                  </output>
                </div>
                <input
                  id={hoursId}
                  type="range"
                  min={5}
                  max={200}
                  step={5}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  onInput={(e) => setHours(Number(e.currentTarget.value))}
                  style={{ '--fill': `${hoursFill}%` } as React.CSSProperties}
                />
              </div>

              <div className="grid gap-6 border-t pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Kaçırılan büyüme / yıl</p>
                  <p className="mt-1 font-serif text-3xl tabular-nums">
                    <RisingAmount value={missedGrowth} />
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Boşa giden emek / yıl</p>
                  <p className="mt-1 font-serif text-3xl tabular-nums">{tl.format(wastedTime)}</p>
                </div>
              </div>

              <div className="rounded-xl border border-gold/30 bg-background p-6 md:p-8" aria-live="polite">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">Masada bıraktığınız toplam değer</p>
                <p className="mt-3 font-serif text-5xl leading-none tracking-tight text-gold-gradient tabular-nums md:text-7xl">
                  {tl.format(total)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Yani bu sayfayı okuduğunuz her gün yaklaşık{' '}
                  <RisingAmount value={perDay} /> rakibinizin kasasına akıyor.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                  Tahmini hesap: %14 AI destekli verim artışı ve saatlik {tl.format(HOURLY_VALUE)} emek değeri
                  baz alınmıştır. Gerçek rakamınızı analizde çıkarıyoruz.
                </p>
                <a
                  href="/basvuru"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-soft"
                >
                  Bu kaybı durdur
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
