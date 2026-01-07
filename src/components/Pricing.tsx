'use client'

import { Check, Star } from 'lucide-react'
import { useState } from 'react'

const tiers = [
  {
    id: 'starter',
    name: 'Starter',
    price: 79,
    description: 'Perfect for side projects and MVPs',
    features: [
      'Next.js 14 App Router',
      'Tailwind CSS styling',
      'TypeScript configured',
      'SEO optimized',
      'Responsive design',
      '5 landing page sections',
      'Contact form',
      'Basic analytics setup',
      '3 months updates',
      'Community support',
    ],
    cta: 'Get Starter',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 149,
    description: 'Everything you need to launch a real SaaS',
    popular: true,
    features: [
      'Everything in Starter',
      'Stripe payments integration',
      'User authentication (NextAuth)',
      'Database setup (Prisma + PostgreSQL)',
      'Email system (Resend)',
      'Admin dashboard',
      'User management',
      'Subscription handling',
      'Webhook processing',
      '15+ components',
      '6 months updates',
      'Priority email support',
    ],
    cta: 'Get Pro',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    description: 'For teams building production apps',
    features: [
      'Everything in Pro',
      'Multi-tenant architecture',
      'Team workspaces',
      'Role-based access control',
      'API rate limiting',
      'Advanced analytics',
      'Audit logs',
      'Custom domain support',
      'White-label ready',
      '30+ components',
      'Lifetime updates',
      '1-on-1 setup call',
      'Slack support channel',
    ],
    cta: 'Get Enterprise',
  },
]

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null)

  const handlePurchase = async (productId: string) => {
    setLoading(productId)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Something went wrong. Please try again.')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Pricing</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose your launch package
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            One-time payment, lifetime access. No subscriptions, no hidden fees.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-3xl p-8 ring-1 ${
                tier.popular
                  ? 'bg-white ring-2 ring-primary-600 shadow-xl scale-105'
                  : 'bg-white ring-gray-200'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-primary-600 px-4 py-1 text-sm font-semibold text-white">
                    <Star className="h-4 w-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{tier.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-bold tracking-tight text-gray-900">${tier.price}</span>
                  <span className="text-sm text-gray-600">one-time</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 text-primary-600 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePurchase(tier.id)}
                disabled={loading === tier.id}
                className={`w-full rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                  tier.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/30'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading === tier.id ? 'Loading...' : tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Money back guarantee */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-6 py-3 text-sm text-green-800">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">30-day money-back guarantee</span>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            Not satisfied? Get a full refund within 30 days, no questions asked.
          </p>
        </div>
      </div>
    </section>
  )
}
