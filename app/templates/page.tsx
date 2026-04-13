import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileNav from '@/components/layout/MobileNav'
import CTASection from '@/components/marketing/CTASection'
import { STYLE_PRESETS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'QR Code Templates — Ready-Made Styles & Designs',
  description:
    'Browse QR code style templates for restaurants, real estate, events, business cards, packaging, and more. Classic, gradient, and branded styles. Free to use.',
  alternates: { canonical: 'https://qr-maker.dev/templates' },
}

// Expanded template set merging presets + additional
const TEMPLATES = [
  // From presets
  ...STYLE_PRESETS.map((p) => ({
    name: p.name,
    emoji: p.emoji,
    fg: p.fgColor,
    bg: p.bgColor,
    dotStyle: p.dotStyle,
    pro: false,
    category: 'Universal',
    gradient: p.useGradient,
  })),
  // Additional premium
  { name: 'Navy Pro',       emoji: '💼', fg: '#1E40AF', bg: '#EFF6FF', dotStyle: 'rounded',       pro: true,  category: 'Business',    gradient: false },
  { name: 'Healthcare',     emoji: '🏥', fg: '#0E7490', bg: '#F0F9FF', dotStyle: 'extra-rounded', pro: true,  category: 'Medical',     gradient: false },
  { name: 'Education',      emoji: '📚', fg: '#7C2D12', bg: '#FFF7ED', dotStyle: 'classy',        pro: true,  category: 'Education',   gradient: false },
  { name: 'Luxury Gold',    emoji: '✨', fg: '#92400E', bg: '#FFFBEB', dotStyle: 'dots',          pro: true,  category: 'Premium',     gradient: false },
  { name: 'Retail Red',     emoji: '🛍',  fg: '#9F1239', bg: '#FFF1F2', dotStyle: 'rounded',      pro: true,  category: 'Retail',      gradient: false },
  { name: 'Tech Dark',      emoji: '⚡', fg: '#818CF8', bg: '#0F172A', dotStyle: 'extra-rounded', pro: true,  category: 'Tech',        gradient: false },
  { name: 'Gradient Purple',emoji: '🔮', fg: '#7C3AED', bg: '#F5F3FF', dotStyle: 'dots',          pro: true,  category: 'Creative',    gradient: true  },
  { name: 'Gradient Mint',  emoji: '🌿', fg: '#059669', bg: '#ECFDF5', dotStyle: 'rounded',       pro: true,  category: 'Wellness',    gradient: true  },
  { name: 'Gradient Fire',  emoji: '🔥', fg: '#DC2626', bg: '#FFF7ED', dotStyle: 'classy-rounded',pro: true,  category: 'Restaurant',  gradient: true  },
]

const CATEGORIES = ['All', 'Universal', 'Business', 'Restaurant', 'Creative', 'Premium', 'Tech']

// Static SVG QR preview (decorative, not scannable — for visual template demo)
function QRStylePreview({ fg, bg, dotStyle, gradient }: { fg: string; bg: string; dotStyle: string; gradient?: boolean }) {
  const isRound = dotStyle === 'dots' || dotStyle === 'rounded' || dotStyle === 'extra-rounded' || dotStyle === 'classy-rounded'
  const r = isRound ? 2.5 : 0.5
  const dots: [number, number][] = []
  // Generate a simple representative dot pattern
  const pattern = [
    [0,0,1,0,0,0,1,0,0],[1,0,1,0,1,0,1,0,1],[0,1,0,0,0,1,0,1,0],
    [0,0,1,1,0,0,1,0,1],[1,0,0,0,1,0,0,1,0],[0,1,1,0,0,1,1,0,1],
    [0,0,0,1,0,1,0,0,0],[1,0,1,0,1,0,1,0,1],[0,1,0,0,0,1,0,1,0],
  ]
  pattern.forEach((row, y) => row.forEach((v, x) => { if (v) dots.push([x, y]) }))

  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className="block">
      <rect width="48" height="48" fill={bg} rx="3" />
      {/* Corner eyes */}
      {[[2,2],[30,2],[2,30]].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx} y={cy} width={14} height={14} rx={isRound ? 3 : 1} fill={gradient ? '#888' : fg} />
          <rect x={cx+2} y={cy+2} width={10} height={10} rx={isRound ? 2 : 0.5} fill={bg} />
          <rect x={cx+4} y={cy+4} width={6} height={6} rx={isRound ? 1.5 : 0} fill={gradient ? '#888' : fg} />
        </g>
      ))}
      {/* Data dots */}
      {dots.map(([dx, dy]) => (
        <rect key={`${dx}-${dy}`}
          x={18 + dx * 3.2} y={18 + dy * 3.2}
          width={2.4} height={2.4}
          rx={r}
          fill={gradient ? '#888' : fg}
          opacity={0.85}
        />
      ))}
      {gradient && (
        <>
          <defs>
            <linearGradient id={`g${fg.replace('#','')}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={fg} />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          {/* Re-render dots with gradient */}
          {[[2,2],[30,2],[2,30]].map(([cx, cy], i) => (
            <g key={`g${i}`}>
              <rect x={cx} y={cy} width={14} height={14} rx={isRound ? 3 : 1} fill={`url(#g${fg.replace('#','')})`} />
              <rect x={cx+2} y={cy+2} width={10} height={10} rx={isRound ? 2 : 0.5} fill={bg} />
              <rect x={cx+4} y={cy+4} width={6} height={6} rx={isRound ? 1.5 : 0} fill={`url(#g${fg.replace('#','')})`} />
            </g>
          ))}
          {dots.map(([dx, dy]) => (
            <rect key={`gd${dx}-${dy}`}
              x={18 + dx * 3.2} y={18 + dy * 3.2}
              width={2.4} height={2.4} rx={r}
              fill={`url(#g${fg.replace('#','')})`}
            />
          ))}
        </>
      )}
    </svg>
  )
}

export default function TemplatesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pb-24 md:pb-8">
        {/* Header */}
        <section className="bg-white border-b border-gray-100 py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <span className="chip mb-5">Templates</span>
            <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
              QR code style templates
            </h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-6">
              One-click presets for any brand or industry. Apply in the Style tab of the generator — free to customize and download.
            </p>
            <Link href="/qr-code-generator" className="btn-primary gap-2 text-base px-6 py-3">
              Open generator →
            </Link>
          </div>
        </section>

        {/* What's included */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { label: 'Solid color presets', count: '10', icon: '🎨' },
                { label: 'Gradient presets', count: '5+', icon: '🌈' },
                { label: 'Dot style options', count: '6', icon: '⚫' },
                { label: 'Corner variations', count: '9', icon: '◼' },
              ].map(({ label, count, icon }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5 text-center">
                  <div className="text-2xl mb-2">{icon}</div>
                  <p className="font-display text-2xl font-bold text-gray-900">{count}</p>
                  <p className="text-xs text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Category filters (decorative — static page) */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {CATEGORIES.map((c) => (
                <span
                  key={c}
                  className="px-3.5 py-1.5 text-xs font-medium rounded-full border bg-white border-gray-200 text-gray-600"
                >
                  {c}
                </span>
              ))}
            </div>

            {/* Template grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {TEMPLATES.map((t) => (
                <Link
                  key={t.name}
                  href="/qr-code-generator"
                  className="group bg-white rounded-2xl border border-gray-100 hover:border-brand-200 shadow-soft hover:shadow-medium transition-all p-4 flex flex-col items-center gap-3"
                >
                  {/* Preview */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden"
                    style={{ background: t.bg }}
                  >
                    <QRStylePreview fg={t.fg} bg={t.bg} dotStyle={t.dotStyle} gradient={t.gradient} />
                  </div>

                  <div className="text-center w-full">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <p className="text-xs font-semibold text-gray-700 group-hover:text-brand-600 transition-colors">
                        {t.name}
                      </p>
                      {t.pro && (
                        <span className="text-[9px] px-1 py-0.5 bg-brand-50 text-brand-600 rounded font-semibold border border-brand-100">PRO</span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400">{t.category}</p>
                  </div>
                </Link>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 mt-8">
              All styles are available in the generator.{' '}
              <Link href="/qr-code-generator" className="text-brand-600 font-medium hover:underline">
                Open the Style tab →
              </Link>
            </p>
          </div>
        </section>

        {/* How to use */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6 text-center">
              How to apply a template
            </h2>
            <div className="space-y-4">
              {[
                { step: '1', title: 'Open the QR generator', desc: 'Go to the generator and enter your URL or content in the Content tab.' },
                { step: '2', title: 'Switch to the Style tab', desc: 'Click the Style tab. The Template Presets row appears at the top.' },
                { step: '3', title: 'Click a preset', desc: 'Click any preset to instantly apply its colors, dot style, and corner shape.' },
                { step: '4', title: 'Customize further', desc: 'Adjust individual colors, upload your logo, add a CTA frame, and tweak dot styles.' },
                { step: '5', title: 'Download', desc: 'Click Download in the Export tab. PNG and SVG are free; PDF and print-ready formats are Pro.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-brand-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <MobileNav />
    </>
  )
}
