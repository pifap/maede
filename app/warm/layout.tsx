import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '../globals-warm.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Luxe - Premium Social Commerce (Warm Editorial)',
  description: 'Magazine-inspired social-commerce with warm, editorial aesthetic.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
