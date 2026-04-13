import Link from 'next/link'
import { Zap } from 'lucide-react'

const FOOTER_LINKS = {
  Product: [
    { href: '/qr-code-generator', label: 'QR Generator' },
    { href: '/features', label: 'Features' },
    { href: '/templates', label: 'Templates' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/scan-test', label: 'Scan Tester' },
    { href: '/api-docs', label: 'API' },
  ],
  'QR Types': [
    { href: '/qr-code-generator/url', label: 'URL QR Code' },
    { href: '/qr-code-generator/wifi', label: 'Wi-Fi QR Code' },
    { href: '/qr-code-generator/vcard', label: 'vCard / Contact' },
    { href: '/qr-code-generator/restaurant-menu', label: 'Restaurant Menu' },
    { href: '/qr-code-generator/real-estate', label: 'Real Estate' },
    { href: '/qr-code-generator/business-card', label: 'Business Card' },
  ],
  'Use Cases': [
    { href: '/use-cases', label: 'All Use Cases' },
    { href: '/qr-code-generator/event', label: 'Events' },
    { href: '/qr-code-generator/payment', label: 'Payments' },
    { href: '/qr-code-generator/pdf', label: 'PDF Link' },
    { href: '/qr-code-generator/social-link', label: 'Social Profile' },
  ],
  Resources: [
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/features', label: 'Features' },
    { href: '/compare', label: 'Compare' },
    { href: '/support', label: 'Support' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand col */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg text-white mb-3">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              QR Maker
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              The best QR code platform for US businesses. Free to start.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">SSL secured</span>
              <span className="px-2.5 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">CCPA compliant</span>
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white text-sm font-medium mb-4">{heading}</h3>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}
                      className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} QR Maker. All rights reserved.
          </p>
          <div className="flex gap-5">
            {[
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/terms', label: 'Terms of Service' },
              { href: '/cookies', label: 'Cookie Policy' },
            ].map((l) => (
              <Link key={l.href} href={l.href}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
