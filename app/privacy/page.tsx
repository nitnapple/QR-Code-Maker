import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy — QR Maker',
  description: 'QR Maker privacy policy. Learn how we collect, use, and protect your data. CCPA and GDPR compliant.',
  alternates: { canonical: 'https://qr-maker.dev/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pb-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-400 text-sm mb-10">Last updated: June 15, 2024</p>
          <div className="prose-qr">
            <p>
              QR Maker (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your
              privacy. This policy explains what data we collect, how we use it, and your rights as a user — in
              plain English.
            </p>
            <h2>Information we collect</h2>
            <p>
              We collect information you provide directly (your email address and billing info when you sign up),
              information collected automatically when you use the platform (browser type, device, IP address,
              pages visited), and scan analytics data for dynamic QR codes you create (total scans, device type,
              geographic region).
            </p>
            <h2>How we use your information</h2>
            <ul>
              <li>To provide and improve the QR Maker platform</li>
              <li>To process your subscription payments via Stripe</li>
              <li>To send transactional emails (receipts, password resets)</li>
              <li>To provide scan analytics for your dynamic QR codes</li>
              <li>To detect and prevent fraud or abuse</li>
            </ul>
            <h2>Data sharing</h2>
            <p>
              We do not sell your personal data to third parties. We share data only with service providers
              necessary to operate the platform (Stripe for payments, Vercel for hosting, Resend for email).
              All sub-processors are contractually bound to protect your data.
            </p>
            <h2>CCPA rights (California residents)</h2>
            <p>
              If you are a California resident, you have the right to know what personal information we collect,
              to delete your personal information, to opt out of any sale of personal information (we do not sell),
              and to non-discrimination for exercising these rights. Contact us at privacy@qr-maker.dev to exercise
              your rights.
            </p>
            <h2>Data retention</h2>
            <p>
              We retain account data for as long as your account is active. Scan analytics data is retained for
              24 months on the Pro plan. You can delete your account and all associated data at any time from
              your account settings.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about this policy? Email us at <a href="mailto:privacy@qr-maker.dev">privacy@qr-maker.dev</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
