import { Reveal } from './reveal'

const outcomes = [
  {
    tag: 'AI Marketing',
    title: 'Reklam bütçeniz artık tahmin değil, hesap.',
    body: 'Yapay zekâ kitlelerinizi saatlik analiz eder, kreatifleri kendi kendine test eder ve kazananı ölçekler. Boşa giden her lira yakalanır.',
    result: 'Daha düşük edinme maliyeti',
  },
  {
    tag: 'AI Danışmanlık',
    title: 'Şirketinizin neresi para sızdırıyor? Biliyoruz.',
    body: 'Süreçlerinizi röntgen gibi tarar, otomasyona en hızlı geri dönüş verecek noktaları sıralarız. Teori değil, uygulanabilir yol haritası.',
    result: 'Net yatırım geri dönüş planı',
  },
  {
    tag: 'AI Influencer',
    title: 'Hiç yorulmayan, hiç skandal çıkarmayan yüzünüz.',
    body: 'Markanıza özel tasarlanmış dijital kişilikler; her gün, her platformda, her dilde içerik üretir. Ajans ücreti yok, menajer yok.',
    result: '7/24 sınırsız içerik',
  },
  {
    tag: 'AI Web Sitesi',
    title: 'Ziyaretçiyi müşteriye çeviren bir satış temsilcisi.',
    body: 'Sadece güzel görünen değil; her ziyaretçiye göre konuşan, soru yanıtlayan, randevu alan ve satışı kapatan siteler inşa ederiz.',
    result: 'Daha yüksek dönüşüm',
  },
  {
    tag: 'Marka Yönetimi',
    title: 'Pazarda hatırlanan değil, tercih edilen olun.',
    body: 'Konumlandırmadan ses tonuna, görsel kimlikten itibar takibine kadar markanızı yapay zekâ destekli bir disiplinle yönetiriz.',
    result: 'Fiyat değil, değer rekabeti',
  },
  {
    tag: 'AI Yazılım Projeleri',
    title: 'Fikrinizi aylar değil, haftalar içinde ürüne çevirin.',
    body: 'Özel AI ajanları, iç araçlar ve SaaS ürünleri. Ekibinizin yerine geçmez; ekibinizi on kat güçlü kılar.',
    result: 'Ölçeklenebilir dijital varlık',
  },
]

export function Services() {
  return (
    <section id="sistem" className="scroll-mt-24 border-t">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Vorfy Sistemi</p>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
              Biz hizmet satmayız. <em className="text-gold-gradient">Sonuç inşa ederiz.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
              Altı ayrı ajansla uğraşmak yerine tek bir beyin. Her parça diğerini besler; birlikte rakiplerinizin
              kopyalayamayacağı bir büyüme motoru oluşturur.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((o, i) => (
            <Reveal as="li" key={o.tag} delay={(i % 3) * 100} className="group bg-background">
              <article className="flex h-full flex-col p-8 transition-colors duration-500 group-hover:bg-card md:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{o.tag}</p>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-balance">{o.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground text-pretty">{o.body}</p>
                <p className="mt-8 flex items-center gap-3 border-t pt-6 text-sm text-foreground">
                  <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                  {o.result}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
