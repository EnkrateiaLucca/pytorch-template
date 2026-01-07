import { Star } from 'lucide-react'

const testimonials = [
  {
    content: "LaunchFast saved me at least 2 months of development time. The Stripe integration alone would have taken me weeks. Highly recommend!",
    author: 'Sarah Chen',
    role: 'Founder, DataSync',
    avatar: 'SC',
    rating: 5,
  },
  {
    content: "I've bought 3 different boilerplates before and this is by far the best. The code is clean, well-documented, and actually works out of the box.",
    author: 'Marcus Johnson',
    role: 'Senior Developer',
    avatar: 'MJ',
    rating: 5,
  },
  {
    content: "Went from idea to launch in 2 weeks. The authentication and email systems were exactly what I needed. Worth every penny.",
    author: 'Emily Rodriguez',
    role: 'Indie Hacker',
    avatar: 'ER',
    rating: 5,
  },
  {
    content: "The support is incredible. Had a question about webhooks and got a detailed response within hours. This isn't just a template, it's a complete solution.",
    author: 'David Park',
    role: 'CTO, TechStart',
    avatar: 'DP',
    rating: 5,
  },
  {
    content: "Used LaunchFast to build my micro-SaaS. Hit $2K MRR in the first month. The pre-built components let me focus on what makes my product unique.",
    author: 'Alex Thompson',
    role: 'Solo Founder',
    avatar: 'AT',
    rating: 5,
  },
  {
    content: "As someone who's not a full-time developer, this was a game changer. Everything just works. Deployed to Vercel in minutes.",
    author: 'Rachel Kim',
    role: 'Product Manager',
    avatar: 'RK',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by developers worldwide
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Join 500+ developers who shipped faster with LaunchFast
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl bg-gray-50 p-8 ring-1 ring-gray-200 hover:ring-primary-300 transition-all"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
