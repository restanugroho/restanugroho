import Image from 'next/image'
import Link from 'next/link'
import { projects } from './projects'
import styles from './Hero.module.css'

export default function ProjectCards() {
  return (
    <div className={styles.deck}>
      {projects.map(({ slug, name, description, href, thumbnail }) => (
        <article key={name} className={styles.projectCard}>
          <div className={styles.thumbnail}>
            <Image src={thumbnail} alt="" fill sizes="(max-aspect-ratio: 1/1) 70vw, 41vw" />
          </div>
          <h3>{name}</h3>
          <p>{description}</p>
          <div className={styles.cardActions}>
            <Link href={`/projects/${slug}`} aria-label={`My Contribution — ${name}`}>My Contribution</Link>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Project — ${name}`}>
              Visit Project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}
