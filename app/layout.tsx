import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import '../styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const montserrat = Montserrat({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: "MESSALI — L'élégance d'un style intemporel",
    template: '%s — MESSALI',
  },
  description:
    'Maison de création fondée en hommage à un héritage familial. Collections QADIM & MIZAN — pièces structurées, séries limitées, savoir-faire artisanal.',
  keywords: [
    'MESSALI',
    'mode',
    'luxe accessible',
    'collection',
    'QADIM',
    'MIZAN',
    'élégance',
  ],
  authors: [{ name: 'MESSALI' }],
  openGraph: {
    title: "MESSALI — L'élégance d'un style intemporel",
    description: 'Maison de création. Pièces structurées, séries limitées.',
    siteName: 'MESSALI',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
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
    <html lang="fr" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="bg-[var(--blanc-casse)]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}