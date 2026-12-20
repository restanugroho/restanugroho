import Image from 'next/image'
import ndaki from '../images/projects/ndaki.jpg'
import yho from '../images/projects/yho.jpg'
import anres from '../images/projects/anres.jpg'
import styles from './Hero.module.css'

const projects = [
  { name: 'Ndaki App', href: 'https://ndaki.site/',
    description: 'Plan hikes with trail maps and track your location along the route.',
    thumbnail: ndaki },
  { name: 'Yho Agency', href: 'https://www.yhoikidigitalnusantara.my.id/#business-units',
    description: 'A digital agency building websites, mobile apps and brand identities.',
    thumbnail: yho },
  { name: 'Anres Store', href: 'https://anresstore.site/',
    description: 'Top up games, buy mobile credit and browse premium app subscriptions.',
    thumbnail: anres },
]

export default function ProjectCards() {
  return (
    <div className={styles.deck}>
      {projects.map(({ name, description, href, thumbnail }) => (
        <article key={name} className={styles.projectCard}>
          <div className={styles.thumbnail}>
            <Image src={thumbnail} alt="" fill sizes="(max-aspect-ratio: 1/1) 70vw, 41vw" />
          </div>
          <h3>{name}</h3>
          <p>{description}</p>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Project — ${name}`}>
            Visit Project <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  )
}
