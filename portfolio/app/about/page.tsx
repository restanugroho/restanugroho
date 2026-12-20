import Link from 'next/link'
import Image from 'next/image'
import portrait from '../../images/resta.png'
import styles from './page.module.css'

export const metadata = { title: 'About • Resta Nugroho' }

export default function About() {
  return (
    <main className={styles.page}>
      <Link href="/#about">← Back to portfolio</Link>
      <article>
        <div>
          <p>About / Semarang, Indonesia</p>
          <h1>Resta<br />Nugroho</h1>
          <p>I’m a software engineer and graphic designer. I founded PT Yhoiki Digital Nusantara, where I design and build mobile apps and websites.</p>
          <p>My work includes Ndaki, a hiking app with maps and location tracking, and Yho Agency, where I work on websites, apps and brand identities for businesses.</p>
          <a href="mailto:restanugroho21@gmail.com">Get in touch ↗</a>
        </div>
        <Image src={portrait} alt="Resta Nugroho" sizes="(max-width: 760px) 90vw, 40vw" />
      </article>
    </main>
  )
}
