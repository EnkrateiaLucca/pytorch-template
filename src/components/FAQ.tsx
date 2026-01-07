'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What exactly do I get when I purchase LaunchFast?',
    answer: "You get complete access to the source code as a downloadable ZIP file. This includes all Next.js components, API routes, database schemas, email templates, and documentation. You can use it for unlimited personal and commercial projects.",
  },
  {
    question: 'Is this a one-time payment or subscription?',
    answer: "It's a one-time payment! Pay once and get lifetime access to the codebase. You'll also receive free updates for the period specified in your plan (3 months for Starter, 6 months for Pro, lifetime for Enterprise).",
  },
  {
    question: 'Do I need to know how to code?',
    answer: "Basic knowledge of React and JavaScript is recommended. The documentation walks you through everything step by step, and the code is well-commented. However, this is a developer tool, not a no-code solution.",
  },
  {
    question: 'What tech stack does LaunchFast use?',
    answer: "LaunchFast is built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma (for database), NextAuth.js (for authentication), Stripe (for payments), and Resend (for emails). All modern, battle-tested technologies.",
  },
  {
    question: 'Can I use LaunchFast for client projects?',
    answer: "Yes! You can use LaunchFast for unlimited personal and client projects. Each purchase gives you a license to use the code however you want. The only restriction is you cannot resell the template itself.",
  },
  {
    question: 'How do I get support if I have questions?',
    answer: "Starter gets community support (Discord). Pro gets priority email support with 24-48 hour response times. Enterprise includes a 1-on-1 setup call and a private Slack channel for direct support.",
  },
  {
    question: 'What if I want a refund?',
    answer: "We offer a 30-day money-back guarantee. If you're not satisfied for any reason, just email us and we'll process a full refund, no questions asked.",
  },
  {
    question: 'How often is LaunchFast updated?',
    answer: "We release updates regularly to keep up with the latest Next.js features, security patches, and community feedback. Major updates are announced via email to all customers.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">FAQ</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently asked questions
          </p>
        </div>

        <div className="mt-16 divide-y divide-gray-200">
          {faqs.map((faq, index) => (
            <div key={index} className="py-6">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-start justify-between text-left"
              >
                <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`ml-4 h-6 w-6 flex-shrink-0 text-gray-500 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <p className="mt-4 text-gray-600 leading-relaxed animate-fade-in">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
