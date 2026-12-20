import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata = {
  title: 'Resta Nugroho — Software Engineer & Graphic Designer',
  description: 'Selected mobile, web and identity projects by Resta Nugroho, founder of PT Yhoiki Digital Nusantara in Salatiga, Indonesia.'
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={GeistSans.className}><body>{children}</body></html>
}
