import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-brand-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)] pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Start creating QR codes for free
        </h2>
        <p className="text-brand-200 text-lg leading-relaxed mb-8">
          Join 50,000+ US businesses using QR Maker. No credit card required to get started.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/qr-code-generator"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors shadow-medium text-base"
          >
            Create your free QR code
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-700 text-white font-medium rounded-xl hover:bg-brand-800 transition-colors text-base border border-brand-500"
          >
            See Pro plans from $9/mo
          </Link>
        </div>
        <p className="text-brand-300 text-sm mt-5">
          Static QR codes are free forever · Dynamic codes from $9/month
        </p>
      </div>
    </section>
  )
}
