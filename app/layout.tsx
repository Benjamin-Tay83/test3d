import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abhinex | Where Technology Meets Simplicity & Trust',
  description:
    'Abhinex innovates the digital world — building human-centered, AI-powered software that feels personal, simple, and trustworthy. Empowering businesses globally.',
  keywords: [
    'Abhinex',
    'software development',
    'AI-powered solutions',
    'human-centered design',
    'digital innovation',
    'web development',
    'simplicity',
    'trust',
  ],
  openGraph: {
    title: 'Abhinex | Where Technology Meets Simplicity & Trust',
    description:
      'Innovating the digital world. Building software that feels personal, simple, and built for humans.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
