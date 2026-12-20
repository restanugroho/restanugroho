import Opening from './Opening'
import { Title, Rosette } from './Depth'
import Nav from './Nav'
import { Gallery } from './Gallery'
import Studies from './Studies'
import Stack from './Stack'
import { Words, Layer, Layers } from './Words'
import { Sculpture, SmoothScroll } from './Motion'

const projects = [
  [
    'Ndaki Mobile App',
    'Mobile engineering',
    'A hiking companion that combines trail maps, location tracking and AI-assisted exploration.',
    '',
  ],
  [
    'Ndaki.site',
    'Web development',
    'The web home of Ndaki, a project for hikers and outdoor explorers.',
    'ndaki.site',
  ],
  [
    'Yhoiki Digital Nusantara',
    'Founder · Digital services',
    'My company brings web and mobile development, visual branding and interface design together.',
    'yhoikidigitalnusantara.my.id',
  ],
  [
    'Anres Store',
    'Brand identity · Commerce',
    'I designed the logo, brand guidelines and social feed, built the storefront and connected payments and product providers.',
    'anresstore.site',
  ],
  [
    'Yhoiki OS',
    'Enterprise software',
    'An internal workspace for coordinating operations across roles at Yhoiki.',
    'yhoiki-os.vercel.app',
  ],
]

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

function Landscape() {
  return (
    <svg
      viewBox="0 0 900 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="900" height="500" fill="#badbf2" />
      <circle cx="629" cy="136" r="81" fill="#fff8da" />
      <path
        fill="#82acd2"
        d="M0 297L138 183 212 223 469 47 520 112 550 119 723 253 839 177 900 210V500H0Z"
      />
      <path
        fill="#f8fcff"
        d="M290 169L469 47 520 112 550 119 608 165 536 139 546 168 469 101 415 162 432 116Z"
      />
      <path
        fill="#39749e"
        d="M0 220L132 282 211 269 418 357 729 198 795 210 900 153V500H0Z"
      />
      <path fill="#103f55" d="M0 255Q320 420 530 350L900 246V500H0Z" />
      <path fill="#092e39" d="M0 304L509 448 900 300V500H0Z" />
      <path
        d="M280 510Q650 416 513 403T543 338T625 307"
        stroke="#ccff72"
        strokeWidth="6"
        fill="none"
        strokeDasharray="12 6"
      />
      <circle cx="625" cy="307" r="11" fill="#ccff72" />
    </svg>
  )
}

function ProjectsSection() {
  return (
    <Gallery>
      {projects.map(([name, type, description, url], i) => (
        <article key={name}>
          <div className={'print p' + i} aria-hidden="true">
            {i === 0 ? (
              <>
                <Layer by={5} className="backdrop contours">
                  <svg
                    viewBox="0 0 840 500"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    {Array.from({ length: 24 }, (_, j) => (
                      <path
                        key={j}
                        fill="none"
                        stroke="#639b82"
                        strokeWidth="1.5"
                        transform={'translate(0 ' + (j * 26 - 400) + ')'}
                        d="M-20 380 Q30 200 170 320 T380 250 T660 140 T890 175"
                      />
                    ))}
                    <path
                      d="M-20 460 Q205 470 187 345 T290 238 T490 201 Q760 280 640 165 T740 82"
                      stroke="#163f3e"
                      fill="none"
                      strokeWidth="5"
                      strokeDasharray="12 7"
                    />
                    <circle cx="740" cy="82" r="14" fill="#163f3e" />
                  </svg>
                </Layer>
                <Layer by={-9} className="device">
                  <div className="phone">
                    <Landscape />
                    <strong>Ndaki</strong>
                  </div>
                </Layer>
              </>
            ) : i === 1 ? (
              <>
                <Layer by={6} className="backdrop">
                  <Landscape />
                </Layer>
                <Layer by={-15}>
                  <strong>ndaki.</strong>
                </Layer>
              </>
            ) : i === 2 ? (
              <Layer className="fanLayer" by={-12}>
                <div className="fan">
                  {Array.from({ length: 12 }, (_, j) => (
                    <i
                      key={j}
                      style={{ transform: 'rotate(' + j * 15 + 'deg)' }}
                    />
                  ))}
                </div>
              </Layer>
            ) : i === 3 ? (
              <Layer by={-13}>
                <strong>
                  anres<span>✳︎</span>
                </strong>
              </Layer>
            ) : (
              <>
                <div className="rings" />
                <Layer by={-12}>
                  <strong>Yhoiki OS</strong>
                </Layer>
              </>
            )}
          </div>
          <div className="cardBody">
            <small>
              0{i + 1} / {type}
            </small>
            <h3>
              <a
                href={url ? 'https://' + url : '#contact'}
                target={url ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={url ? 'Visit ' + name : 'Contact me about ' + name}
              >
                {name} <span>{url ? '↗' : '↘'}</span>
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
