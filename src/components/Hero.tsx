import { ArrowRight, Play, Star, Sparkles, Zap, Shield } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 blur-3xl" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary-200 to-purple-200 opacity-30"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700">
            <Sparkles className="h-4 w-4" />
            <span>Trusted by 500+ developers</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
            Ship your SaaS
            <span className="block gradient-text">in days, not months</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
            The ultimate Next.js boilerplate with authentication, payments, emails, and
            everything you need. Stop wasting time on boilerplate code and
            <span className="font-semibold text-gray-900"> start building your product today</span>.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="btn-primary text-lg px-8 py-4 group"
            >
              Get LaunchFast
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#demo"
              className="btn-secondary text-lg px-8 py-4 group"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">4.9/5</span> from 127 reviews
            </p>
          </div>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {[
            { icon: Zap, text: 'Next.js 14' },
            { icon: Shield, text: 'TypeScript' },
            { icon: Sparkles, text: 'Tailwind CSS' },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md border border-gray-100"
            >
              <Icon className="h-4 w-4 text-primary-600" />
              <span className="text-sm font-medium text-gray-700">{text}</span>
            </div>
          ))}
        </div>

        {/* Hero image/preview */}
        <div className="mt-16 flow-root sm:mt-24">
          <div className="relative rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl lg:p-4">
            <div className="rounded-lg bg-gray-900 shadow-2xl ring-1 ring-gray-900/10 overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 bg-gray-800 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="ml-4 flex-1 rounded bg-gray-700 px-4 py-1 text-xs text-gray-400">
                  localhost:3000
                </div>
              </div>
              {/* Dashboard preview */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 min-h-[300px] sm:min-h-[400px]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Stats cards */}
                  {[
                    { label: 'Total Revenue', value: '$12,450', change: '+12%' },
                    { label: 'Active Users', value: '2,345', change: '+8%' },
                    { label: 'Conversion', value: '3.2%', change: '+2%' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">{stat.label}</p>
                      <p className="text-white text-2xl font-bold mt-1">{stat.value}</p>
                      <p className="text-green-400 text-sm mt-1">{stat.change} this month</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-white font-semibold">Recent Activity</p>
                    <span className="text-primary-400 text-sm">View all</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      'New user signed up - john@example.com',
                      'Payment received - $99.00',
                      'Subscription upgraded to Pro',
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                        <div className="h-2 w-2 rounded-full bg-primary-500" />
                        {activity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
