import {
  CreditCard,
  Lock,
  Mail,
  Database,
  Palette,
  Search,
  BarChart3,
  Users,
  Globe,
  Zap,
  Shield,
  Clock,
} from 'lucide-react'

const features = [
  {
    name: 'Stripe Payments',
    description: 'Accept one-time payments and subscriptions with Stripe. Webhooks, customer portal, and invoice generation included.',
    icon: CreditCard,
  },
  {
    name: 'Authentication',
    description: 'NextAuth.js with email magic links, Google, and GitHub OAuth. Session management and protected routes ready to go.',
    icon: Lock,
  },
  {
    name: 'Transactional Emails',
    description: 'Beautiful email templates with Resend. Welcome emails, password resets, and purchase confirmations pre-built.',
    icon: Mail,
  },
  {
    name: 'Database Ready',
    description: 'Prisma ORM with PostgreSQL. Type-safe queries, migrations, and seeding scripts included.',
    icon: Database,
  },
  {
    name: 'Beautiful UI',
    description: 'Tailwind CSS with 30+ pre-built components. Dark mode support and consistent design system.',
    icon: Palette,
  },
  {
    name: 'SEO Optimized',
    description: 'Meta tags, Open Graph, structured data, and sitemap generation. Rank higher from day one.',
    icon: Search,
  },
  {
    name: 'Analytics',
    description: 'Posthog or Plausible integration for privacy-friendly analytics. Track what matters without cookies.',
    icon: BarChart3,
  },
  {
    name: 'User Management',
    description: 'Admin dashboard to manage users, view subscriptions, and handle support requests.',
    icon: Users,
  },
  {
    name: 'Multi-language',
    description: 'i18n ready with next-intl. Easily add translations and reach a global audience.',
    icon: Globe,
  },
  {
    name: 'Performance',
    description: 'Optimized for Core Web Vitals. Lazy loading, image optimization, and edge-ready deployment.',
    icon: Zap,
  },
  {
    name: 'Security First',
    description: 'CSRF protection, rate limiting, input validation, and security headers configured out of the box.',
    icon: Shield,
  },
  {
    name: 'Save 100+ Hours',
    description: 'Skip the tedious setup. Everything is configured and tested so you can focus on your unique features.',
    icon: Clock,
  },
]

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Everything you need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Ship faster with pre-built features
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Every feature a modern SaaS needs, configured and tested. No more wasting weeks on boilerplate.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="relative rounded-2xl border border-gray-200 p-8 hover:border-primary-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{feature.name}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
