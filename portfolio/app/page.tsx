import Hero from './Hero'
import AboutLink from './AboutLink'
import ProjectCards from './ProjectCards'
import { projects, ribbonTravel, cardTravel } from './projects'
import Opening from './Opening'
import HeroScroll from './HeroScroll'
import Stack from './Stack'
import styles from './Hero.module.css'

const bio = 'I’m Resta Nugroho, a software engineer and graphic designer based in Semarang, Indonesia. I founded Yhoiki Digital Nusantara, where I design and build web and mobile apps.'
const highlights = ['Resta Nugroho', 'software engineer', 'graphic designer', 'Yhoiki Digital Nusantara']
const words = Array.from(bio.matchAll(/\S+\s*/g))

function ProjectRibbon({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={reverse ? styles.backRibbon : styles.ribbon} aria-hidden="true">
      <div className={styles.reel}>
        {[0, 1].map(group => (
          <div key={group}>
            {Array.from({ length: 8 }, (_, index) => (
              <span key={index}>
                My Project
                <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="12">
                  <path d="M40 0V80 M0 40H80 M12 12L68 68 M12 68L68 12" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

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
            <AboutLink />
          </section>
        </HeroScroll>
        <section id="skills" className={styles.skills} aria-labelledby="skills-title">
          <svg className={styles.skillsCurve} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 106 C190 106 310 4 535 4 C790 4 848 88 1090 88 C1240 88 1350 34 1440 16 V120 H0 Z" />
          </svg>
          <div className={styles.skillStage}>
            <svg className={styles.upperStroke} viewBox="0 0 500 390" aria-hidden="true">
              <path id="upper-stroke" pathLength="1" d="M-80 320 C86 348 284 167 204 86 C127 8 50 186 170 223 S387 154 425 -70 L455 -250" />
              <use href="#upper-stroke" className={styles.ink} />
            </svg>
            <h2 id="skills-title" className={styles.skillTitle} aria-label="My Skills">
              {[...'MySkills'].map((letter, index) => (
                <span key={index} aria-hidden="true">{letter}</span>
              ))}
            </h2>
            <Stack />
            <svg className={styles.lowerStroke} viewBox="0 0 500 390" aria-hidden="true">
              <path id="lower-stroke" pathLength="1" d="M580 58 C370 26 163 164 204 280 C244 392 410 221 290 169 C160 113 60 225 60 390 L60 460" />
              <use href="#lower-stroke" className={styles.ink} />
            </svg>
          </div>
          <div className={styles.skillTravel} aria-hidden="true" />
        </section>
        <section id="project" tabIndex={-1} aria-label="My Project" className={styles.projects}>
          {projects.map(({ slug }, index) => (
            <span key={slug} id={`work-${slug}`} className={styles.cardStop}
              style={{ top: (ribbonTravel + (index + 1) * cardTravel) + 'svh' }} />
          ))}
          <svg className={styles.spill} viewBox="0 0 500 260" aria-hidden="true">
            <path d="M35 -2 C35 135 -38 203 -151 177 S-298 70 -458 126 S-690 256 -916 168 S-1240 72 -1600 170 V-2 Z
                     M85 -2 C85 115 158 150 240 112 S382 35 510 82 V-2 Z" />
          </svg>
          <div className={styles.ribbons}>
            <ProjectCards />
            <ProjectRibbon reverse />
            <ProjectRibbon />
          </div>
          <div className={styles.projectTravel} style={{ height: (ribbonTravel + projects.length * cardTravel) + 'svh' }} />
        </section>
      </main>
    </>
  )
}
