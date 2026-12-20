import Hero from './Hero'
import Opening, { OpeningCurve } from './Opening'
import HeroScroll from './HeroScroll'
import Stack from './Stack'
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
        <section id="skills" className={styles.skills} aria-labelledby="skills-title">
          <OpeningCurve className={styles.skillsCurve} />
          <div className={styles.skillStage}>
            <svg className={styles.upperStroke} viewBox="0 0 500 390" aria-hidden="true">
              <path id="upper-stroke" pathLength="1" d="M-240 368 C-62 390 152 270 191 121 C216 26 132 11 99 89 C51 205 238 290 316 154 C370 61 288 -50 466 -158" />
              <use href="#upper-stroke" className={styles.ink} />
            </svg>
            <h2 id="skills-title" className={styles.skillTitle} aria-label="My Skills">
              {[...'MySkills'].map((letter, index) => (
                <span key={index} aria-hidden="true">{letter}</span>
              ))}
            </h2>
            <Stack />
            <svg className={styles.lowerStroke} viewBox="0 0 500 390" aria-hidden="true">
              <path id="lower-stroke" pathLength="1" d="M730 54 C554 163 514 56 397 71 C172 99 140 330 278 315 C401 302 360 119 221 162 C60 212 90 501 -65 614" />
              <use href="#lower-stroke" className={styles.ink} />
            </svg>
          </div>
          <div className={styles.skillTravel} aria-hidden="true" />
        </section>
        <section id="project" tabIndex={-1} aria-label="Projects" className={styles.projects} />
      </main>
    </>
  )
}
