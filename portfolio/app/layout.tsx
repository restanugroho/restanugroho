import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { origin, preview } from './site'
import './globals.css'
const title = 'Resta Nugroho — Software Engineer & Graphic Designer'
const description =
  'Explore mobile apps, websites and brand identities by Resta Nugroho, founder of PT Yhoiki Digital Nusantara in Salatiga, Indonesia.'
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: title, template: '%s — Resta Nugroho' },
  description,
  alternates: { canonical: '/' },
  authors: [{ name: 'Resta Nugroho' }],
  robots: { index: !preview, follow: !preview },
  openGraph: {
    type: 'profile',
    title,
    description,
    url: '/',
    siteName: 'Resta Nugroho',
  },
  twitter: { card: 'summary_large_image' },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  )
}
