'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'
import { CheckCircle, Download, ArrowLeft, Mail, Sparkles } from 'lucide-react'
import Link from 'next/link'

const products: Record<string, { name: string; price: number }> = {
  starter: { name: 'LaunchFast Starter', price: 79 },
  pro: { name: 'LaunchFast Pro', price: 149 },
  enterprise: { name: 'LaunchFast Enterprise', price: 299 },
}

function SuccessContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get('product') || 'pro'
  const product = products[productId] || products.pro
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    // Countdown for redirect or just for fun animation
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success animation */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-24 w-24 rounded-full bg-green-100 animate-ping opacity-25" />
          </div>
          <div className="relative flex items-center justify-center">
            <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
        </div>

        {/* Success message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Payment Successful!
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Thank you for purchasing <span className="font-semibold text-gray-900">{product.name}</span>
        </p>

        {/* Order details card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <span className="text-gray-600">Product</span>
            <span className="font-semibold text-gray-900">{product.name}</span>
          </div>
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <span className="text-gray-600">Amount</span>
            <span className="font-semibold text-gray-900">${product.price}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Status</span>
            <span className="inline-flex items-center gap-1 text-green-600 font-medium">
              <CheckCircle className="h-4 w-4" />
              Complete
            </span>
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-primary-50 rounded-2xl p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-600" />
            What happens next?
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">
                Check your email for the download link (arrives within 5 minutes)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Download className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">
                Download the ZIP file and extract to your projects folder
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">
                Follow the README.md for setup instructions
              </span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Didn&apos;t receive the email? Check your spam folder or contact{' '}
            <a href="mailto:support@launchfast.dev" className="text-primary-600 hover:underline">
              support@launchfast.dev
            </a>
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
