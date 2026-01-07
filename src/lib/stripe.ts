import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
  typescript: true,
})

// Product configuration
export const PRODUCTS = {
  starter: {
    id: 'starter',
    name: 'LaunchFast Starter',
    description: 'Perfect for side projects and MVPs',
    price: 79,
    priceId: process.env.STRIPE_PRICE_STARTER || 'price_starter',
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
    downloadUrl: process.env.PRODUCT_DOWNLOAD_URL_STARTER,
  },
  pro: {
    id: 'pro',
    name: 'LaunchFast Pro',
    description: 'Everything you need to launch a real SaaS',
    price: 149,
    priceId: process.env.STRIPE_PRICE_PRO || 'price_pro',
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
    downloadUrl: process.env.PRODUCT_DOWNLOAD_URL_PRO,
  },
  enterprise: {
    id: 'enterprise',
    name: 'LaunchFast Enterprise',
    description: 'For teams building production apps',
    price: 299,
    priceId: process.env.STRIPE_PRICE_ENTERPRISE || 'price_enterprise',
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
    downloadUrl: process.env.PRODUCT_DOWNLOAD_URL_ENTERPRISE,
  },
} as const

export type ProductId = keyof typeof PRODUCTS
