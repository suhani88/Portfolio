import type { Metadata, Viewport } from 'next'
import { Cinzel, Cormorant_Garamond, Italiana, Pinyon_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Cursor } from '@/components/cursor'
import { Starfield } from '@/components/starfield'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-cinzel',
  display: 'swap',
})
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})
const italiana = Italiana({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-italiana',
  display: 'swap',
})
const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Suhani Agarwal — Creative Direction & Story',
  description:
    'Portfolio of Suhani Agarwal — Creative Director crafting content strategy, brand films and social work that earns attention.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#0a0608',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${italiana.variable} ${pinyon.variable} bg-background`}
    >
      <body className="font-sans antialiased text-foreground grain vignette">
        <Starfield />
        <Cursor />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
