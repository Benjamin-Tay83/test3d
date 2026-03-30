import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NEXUS | Immersive 3D Digital Experiences',
  description:
    'We craft cutting-edge 3D web experiences that captivate, engage, and push the boundaries of digital innovation. Explore the future of the web.',
  keywords: [
    '3D web development',
    'immersive experiences',
    'Three.js',
    'React Three Fiber',
    'creative development',
    'WebGL',
    'interactive design',
  ],
  openGraph: {
    title: 'NEXUS | Immersive 3D Digital Experiences',
    description:
      'Crafting the future of digital experience through immersive 3D web technology.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXUS | Immersive 3D Digital Experiences',
    description:
      'Crafting the future of digital experience through immersive 3D web technology.',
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
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
