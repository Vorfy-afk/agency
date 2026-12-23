import { Nav } from '@/components/site/nav'
import { Hero } from '@/components/site/hero'
import { Marquee } from '@/components/site/marquee'
import { CostOfWaiting } from '@/components/site/cost-of-waiting'
import { Services } from '@/components/site/services'
import { Protocol } from '@/components/site/protocol'
import { Influencer } from '@/components/site/influencer'
import { Proof } from '@/components/site/proof'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <CostOfWaiting />
        <Services />
        <Protocol />
        <Influencer />
        <Proof />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
