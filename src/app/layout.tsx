import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Psychic Mali – Psychologie & Santé mentale',
  description:
    'Psychic Mali : accompagnement en psychologie et santé mentale au Mali. Articles, sensibilisation et prise de rendez-vous en ligne. Confidentialité et écoute.',
  keywords: ['psychologie Mali', 'santé mentale Mali', 'consultation psychologue', 'bien-être mental'],
  openGraph: {
    title: 'Psychic Mali – Psychologie & Santé mentale',
    description: 'Accompagnement en psychologie et santé mentale. Un espace bienveillant pour en parler.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
