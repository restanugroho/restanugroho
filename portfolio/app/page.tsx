import Hero from './Hero'
import Opening from './Opening'
import HeroScroll from './HeroScroll'
import styles from './Hero.module.css'

const bio = 'I’m Resta Nugroho, a software engineer and graphic designer based in Semarang, Indonesia. I founded Yhoiki Digital Nusantara, where I design and build web and mobile apps.'
const highlights = ['Resta Nugroho', 'software engineer', 'graphic designer', 'Yhoiki Digital Nusantara']
const words = Array.from(bio.matchAll(/\S+\s*/g))

export default function Home() {
  return (
    <>
      <Opening />
      <main>
        <HeroScroll>
          <Hero />
          <section id="about" className={styles.about} aria-label="About Resta">
            <p className={styles.bio} aria-label={bio}>
              {words.map(([word], i) => {
                const start = words[i].index
                const phrase = highlights.find(text => start >= bio.indexOf(text) && start < bio.indexOf(text) + text.length)
                return (
                  <span key={i} aria-hidden="true" data-end={phrase ? bio.indexOf(phrase) + phrase.length : undefined}>
                    {[...word].map((letter, j) => <span key={j}>{letter}</span>)}
                  </span>
                )
              })}
            </p>
          </section>
        </HeroScroll>
      </main>
    </>
  )
}
