import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LaunchFast - Ship Your SaaS in Days, Not Months',
  description: 'The ultimate Next.js SaaS boilerplate with authentication, payments, emails, and everything you need to launch fast. Save 100+ hours of development time.',
  keywords: ['SaaS boilerplate', 'Next.js template', 'startup kit', 'authentication', 'Stripe integration', 'React template'],
  authors: [{ name: 'LaunchFast' }],
  openGraph: {
    title: 'LaunchFast - Ship Your SaaS in Days, Not Months',
    description: 'The ultimate Next.js SaaS boilerplate. Save 100+ hours of development time.',
    url: 'https://launchfast.dev',
    siteName: 'LaunchFast',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LaunchFast - Ship Your SaaS in Days, Not Months',
    description: 'The ultimate Next.js SaaS boilerplate. Save 100+ hours of development time.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
