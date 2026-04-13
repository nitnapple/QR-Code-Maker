'use client'
import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { PRICING_PLANS } from '@/lib/constants'
import type { BillingCycle } from '@/types'

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>('monthly')

  return (
    <section className="py-16 md:py-24 bg-gray-50" id="pricing">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="chip mb-4">Pricing</span>
          <h2 className="section-title mb-4">Simple, honest pricing</h2>
          <p className="section-subtitle max-w-xl mx-auto mb-6">
            Start free. Upgrade when your business needs more. Cancel anytime.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex bg-white border border-gray-200 rounded-full p-1 gap-1">
            {(['monthly', 'annual'] as BillingCycle[]).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  billing === b
                    ? 'bg-brand-600 text-white shadow-brand'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {b === 'monthly' ? 'Monthly' : (
                  <span className="flex items-center gap-2">
                    Annual
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                      −20%
                    </span>
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl p-6 flex flex-col transition-shadow ${
                  plan.featured
                    ? 'border-2 border-brand-600 shadow-brand relative'
                    : 'border border-gray-100 shadow-soft hover:shadow-medium'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-600 text-white text-xs font-semibold rounded-full">
                    Most popular
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    {price === 0 ? (
                      <span className="text-4xl font-display font-bold text-gray-900">Free</span>
                    ) : (
                      <>
                        <span className="text-lg font-medium text-gray-500 mt-1">$</span>
                        <span className="text-4xl font-display font-bold text-gray-900">{price}</span>
                        <span className="text-gray-400 text-sm">/mo</span>
                      </>
                    )}
                  </div>
                  {billing === 'annual' && price > 0 && (
                    <p className="text-xs text-emerald-600 font-medium">
                      Billed ${price * 12}/year · Save ${(plan.monthlyPrice - price) * 12}/year
                    </p>
                  )}
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-2.5 text-sm">
                      {f.included ? (
                        <span className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <Check size={9} className="text-emerald-600 stroke-[2.5]" />
                        </span>
                      ) : (
                        <span className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <X size={9} className="text-gray-400 stroke-[2.5]" />
                        </span>
                      )}
                      <span className={f.included ? 'text-gray-700' : 'text-gray-400'}>{f.text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.id === 'free' ? '/qr-code-generator' : '/signup'}
                  className={plan.featured ? 'btn-primary justify-center py-3' : 'btn-secondary justify-center py-3'}
                >
                  {plan.cta}
                </a>
              </div>
            )
          })}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          All paid plans include a 14-day free trial. No credit card required.
          Questions? <a href="/contact" className="text-brand-600 hover:underline">Contact us</a>.
        </p>
      </div>
    </section>
  )
}
