import Image from 'next/image'
import portrait from '../images/resta-2110.png'
import styles from './Hero.module.css'

import Globe from './Globe'
import MagneticLink from './components/MagneticLink'

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      <header className={styles.header}>
        <MagneticLink href="#top" showDot={false} rotatingIcon="©" hoverLabel="Resta Nugroho">Code by Resta</MagneticLink>
        <nav aria-label="Main">
          <MagneticLink href="#about">About</MagneticLink>
          <MagneticLink href="#project">Project</MagneticLink>
          <MagneticLink href="mailto:restanugroho21@gmail.com">Contact</MagneticLink>
        </nav>
      </header>

      <Image className={styles.portrait} src={portrait} alt="Resta Nugroho" preload sizes="80svh" />

      <div className={styles.location}>
        <p>Located<br />in the<br />Semarang, ID</p>
        <Globe />
      </div>

      <div className={styles.roles}>
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M4 4l31 31M9 35h26V9" />
        </svg>
        <p>Software Engineer<br />Graphic Designer<br />Entrepreneur</p>
      </div>

      <h1 className={styles.name} aria-label="Resta Nugroho">
        <span className={styles.track} aria-hidden="true">
          {[0, 1, 2, 3].map(i => <span key={i}>Resta Nugroho</span>)}
        </span>
      </h1>
    </section>
  )
}
