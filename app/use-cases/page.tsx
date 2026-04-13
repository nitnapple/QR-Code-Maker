import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileNav from '@/components/layout/MobileNav'
import UseCases from '@/components/marketing/UseCases'
import CTASection from '@/components/marketing/CTASection'

export const metadata: Metadata = {
  title: 'QR Code Use Cases — For Restaurants, Real Estate, Events & More',
  description:
    'Explore QR code use cases for US businesses. Restaurants, real estate, events, business cards, product packaging, marketing campaigns, and more.',
  alternates: { canonical: 'https://qr-maker.dev/use-cases' },
}

export default function UseCasesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pb-24 md:pb-8">
        <div className="bg-white border-b border-gray-100 py-12 text-center">
          <span className="chip mb-4">Use cases</span>
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
            QR codes for every US business
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            See how businesses across America are using QR Maker to grow their brand and streamline operations.
          </p>
        </div>
        <UseCases />
        <CTASection />
      </main>
      <Footer />
      <MobileNav />
    </>
  )
}
