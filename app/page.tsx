import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { Benefits } from "@/components/benefits"
import { Integrations } from "@/components/integrations"
import { Testimonials } from "@/components/testimonials"
import { PricingPreview } from "@/components/pricing-preview"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Benefits />
      <Integrations />
      <Testimonials />
      <PricingPreview />
      <FAQ />
      <Footer />
    </main>
  )
}
