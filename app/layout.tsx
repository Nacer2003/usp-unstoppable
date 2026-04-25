import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: '#000000',
  userScalable: false,
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'USP Unstoppable | eFootball Elite',
  description:
    'USP Unstoppable - The premier eFootball clan. Elite players, epic tournaments, legendary moments.',
  keywords: [
    'eFotball',
    'FIFA',
    'EA Sports',
    'esports',
    'gaming',
    'clan',
    'tournament',
  ],
  creator: 'USP Unstoppable',
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
