import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileNav from '@/components/layout/MobileNav'
import PricingSection from '@/components/marketing/PricingSection'
import FAQSection from '@/components/marketing/FAQSection'
import Testimonials from '@/components/marketing/Testimonials'

export const metadata: Metadata = {
  title: 'Pricing — Free, Pro & Business QR Code Plans',
  description:
    'QR Maker pricing starts free. Pro plan from $9/month includes dynamic QR codes, scan analytics, logo upload, and 40+ templates. Business from $29/month with team workspace and API.',
  alternates: { canonical: 'https://qr-maker.dev/pricing' },
}

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pb-24 md:pb-8">
        <PricingSection />
        <Testimonials />
        <FAQSection />
      </main>
      <Footer />
      <MobileNav />
    </>
  )
}
