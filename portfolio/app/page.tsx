import Opening from './Opening'
import { Title, Rosette } from './Depth'
import Nav from './Nav'
import { Gallery } from './Gallery'
import Studies from './Studies'
import Stack from './Stack'
import { Words, Layer, Layers } from './Words'
import { Sculpture, SmoothScroll } from './Motion'

import { projects } from './projects'
import Artwork from './Artwork'
function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="stage">
        <div className="type">
          <p className="label">
            <i /> Salatiga, Indonesia
          </p>
          <h1>
            <b>
              <span>Resta</span>
            </b>
            <b>
              <span>Nugroho.</span>
            </b>
          </h1>
          <Words
            className="role"
            text="I build ~software, design ^brands and grow *digital *businesses."
          />
        </div>
        <Layer by={12} className="sculpture">
          <Sculpture />
        </Layer>
      </div>
      <div className="bottom">
        <a href="#work">
          <span>↓</span> Selected work
        </a>
        <a href="#skills">Explore my skills ↘</a>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <Gallery>
      {projects.map(({ slug, name, type, description }, i) => (
        <article key={name}>
          <Artwork i={i} />
          <div className="cardBody">
            <small>
              0{i + 1} / {type}
            </small>
            <h3>
              <a href={'/work/' + slug}>
                {name} <span aria-hidden="true">→</span>
              </a>
            </h3>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </Gallery>
  )
}

function SkillsSection() {
  return (
    <section id="about" className="block split">
      <div className="asideTitle">
        <small>03 / About me</small>
        <Rosette />
      </div>
      <div>
        <h2>
          <span className="line">
            <span className="fill">From identity</span>
          </span>{' '}
          <span className="line">
            <span className="fill">to interface.</span>
          </span>
        </h2>
        <Words text="I founded ~PT ~Yhoiki ~Digital ~Nusantara and study Information Technology at ^UIN ^Salatiga. For *Anres *Store, I designed the ~logo and built the ~checkout ~flow." />
        {[
          [
            'Engineering',
            'React Native, Next.js, TypeScript, Laravel, PostgreSQL and Supabase.',
          ],
          [
            'Design',
            'Visual identity, social media graphics and interface prototypes in Illustrator, Photoshop and Figma.',
          ],
          [
            'Entrepreneurship',
            'I founded Yhoiki Community and run digital projects through PT Yhoiki Digital Nusantara.',
          ],
        ].map(([title, body]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function DesignSection() {
  return (
    <section id="design" className="block">
      <small>04 / Graphic design</small>
      <Title text="Visual studies." />
      <div className="studies">
        <div className="print">
          <div>
            Type
            <br />
            in <em>motion.</em>
          </div>
        </div>
        <div className="print">
          <Studies />
        </div>
      </div>
      <p>Type and form experiments for this portfolio.</p>
    </section>
  )
}

function ContactSection() {
  return (
    <footer id="contact" className="block">
      <small>05 / Contact</small>
      <h2>
        <a href="mailto:restanugroho21@gmail.com" aria-label="Let’s talk">
          <span className="contactWord">Let’s</span>{' '}
          <span className="contactWord">talk</span>{' '}
          <span className="contactWord">↗</span>
        </a>
      </h2>
      <a href="mailto:restanugroho21@gmail.com">restanugroho21@gmail.com</a>
      <div className="bottom">
        <nav>
          <a href="https://github.com/restanugroho">GitHub</a>
          <a href="https://www.linkedin.com/in/resta-nugroho-622086325">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/kendotion_">Instagram</a>
        </nav>
        <a href="#top">Top ↑</a>
      </div>
    </footer>
  )
}

export default function MainPage() {
  return (
    <Layers>
      <Opening />
      <Nav />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Resta Nugroho',
              jobTitle: ['Software Engineer', 'Graphic Designer'],
              sameAs: [
                'https://github.com/restanugroho',
                'https://www.linkedin.com/in/resta-nugroho-622086325',
              ],
              worksFor: {
                '@type': 'Organization',
                name: 'PT Yhoiki Digital Nusantara',
                url: 'https://yhoikidigitalnusantara.my.id',
              },
            }),
          }}
        />
        <SmoothScroll />
        <HeroSection />
        <ProjectsSection />
        <div className="ticker" aria-hidden="true">
          <div>
            {[0, 1].map((n) => (
              <div key={n}>
                {[0, 1].map((i) => (
                  <span key={i}>
                    Software engineering ✳︎ Visual design ✳︎ Entrepreneurship
                    ✳︎{' '}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Stack />
        <SkillsSection />
        <DesignSection />
        <ContactSection />
      </main>
    </Layers>
  )
}
