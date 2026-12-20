import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Resta Nugroho • Software Engineer, Graphic Designer & Entrepreneur',
  description: 'Software Engineer & Graphic Designer based in Semarang, Indonesia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        {children}
      </body>
    </html>
  )
}
