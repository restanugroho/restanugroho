import Image from 'next/image'
import portrait from '../images/resta-2110.png'
import waterfall from '../images/ignite/20261123_083959.jpg.jpeg'
import garden from '../images/ignite/20261124_105821(2).jpg.jpeg'
import beach from '../images/ignite/20261204_154328.jpg.jpeg'
import summit from '../images/ignite/3434.jpg.jpeg'
import styles from './Hero.module.css'

import Globe from './Globe'
import MagneticLink from './components/MagneticLink'

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <header className={styles.header}>
        <MagneticLink href="#top" showDot={false} rotatingIcon="©" hoverLabel="Resta Nugroho">Code by Resta</MagneticLink>
        <nav aria-label="Main">
          <MagneticLink href="#about">About</MagneticLink>
          <MagneticLink href="#project">Project</MagneticLink>
          <MagneticLink href="mailto:restanugroho21@gmail.com">Contact</MagneticLink>
        </nav>
      </header>

      <div className={styles.portrait} style={{ aspectRatio: portrait.width / portrait.height }}>
        <div className={styles.bounce}>
          <Image src={portrait} alt="Resta Nugroho" fill preload sizes="80svh" />
          <div className={styles.album} aria-hidden="true" style={{ maskImage: `url("${portrait.src}")` }}>
            {[garden, summit, waterfall, beach].map(photo => (
              <Image key={photo.src} src={photo} alt="" fill sizes="65svh" />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.location}>
        <p>Located<br />in the<br />Semarang, ID</p>
        <Globe />
      </div>

      <div className={styles.roles}>
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M4 4l31 31M9 35h26V9" />
        </svg>
        {['Software Engineer', 'Graphic Designer', 'Entrepreneur'].map(role => (
          <p className={styles.role} key={role}>
            <span>{role}</span>
            <span aria-hidden="true">{role}</span>
          </p>
        ))}
      </div>

      <h1 className={styles.name} aria-label="Resta Nugroho">
        <span className={styles.track} aria-hidden="true">
          {[0, 1, 2, 3].map(i => (
            <span key={i}><b data-text="Resta Nugroho">Resta Nugroho</b></span>
          ))}
        </span>
      </h1>
    </section>
  )
}
