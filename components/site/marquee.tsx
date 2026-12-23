const items = [
  'AI Marketing',
  'AI Danışmanlık',
  'AI Influencer',
  'AI Web Sitesi',
  'Marka Yönetimi',
  'AI Yazılım Projeleri',
]

const group = [...items, ...items]

function MarqueeGroup({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden || undefined}>
      {group.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-12 font-serif text-3xl whitespace-nowrap text-foreground/80 md:text-4xl"
          aria-hidden={i >= items.length || undefined}
        >
          {item}
          <span className="size-2 rotate-45 bg-gold" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y py-6" aria-label="Hizmet alanları">
      <div className="flex w-max animate-marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  )
}
