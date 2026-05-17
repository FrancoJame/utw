import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Explore Uganda - Discover the Pearl of Africa',
  description: "Explore Uganda's breathtaking tourist attractions, from majestic wildlife safaris to stunning landscapes. Book hotels, lodges, and restaurants near your favorite destinations.",
  keywords: ['Uganda tourism', 'African safari', 'Uganda attractions', 'Pearl of Africa', 'Uganda travel', 'wildlife safari'],
  authors: [{ name: 'Explore Uganda' }],
  openGraph: {
    title: 'Explore Uganda - Discover the Pearl of Africa',
    description: "Explore Uganda's breathtaking tourist attractions, from majestic wildlife safaris to stunning landscapes.",
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a5f38',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}