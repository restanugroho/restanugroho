import Stack from './Stack'
import { Words, Layer, Layers } from './Words'
import { Sculpture, SmoothScroll } from './Motion'

const projects = [
  ['Ndaki Mobile App','Mobile engineering','A hiking companion that combines trail maps, location tracking and AI-assisted exploration.',''],
  ['Ndaki.site','Web development','The web home of Ndaki, a project for hikers and outdoor explorers.','ndaki.site'],
  ['Yhoiki Digital Nusantara','Founder · Digital services','My company brings web and mobile development, visual branding and interface design together.','yhoikidigitalnusantara.my.id'],
  ['Anres Store','Brand identity · Commerce','I designed the logo, brand guidelines and social feed, built the storefront and connected payments and product providers.','anresstore.site'],
  ['Yhoiki OS','Enterprise software','An internal workspace for coordinating operations across roles at Yhoiki.','yhoiki-os.vercel.app']
]

function HeroSection(){
  return <section className="hero" id="top">
    <header><a className="word" href="#top">resta<span>✳</span></a>
      <nav><a href="#work">Work</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#design">Design</a></nav>
      <a href="#contact">Let’s talk ↗</a>
    </header>
    <div className="stage">
      <div className="type"><p className="label"><i/> Salatiga, Indonesia</p>
        <h1><b><span>Resta</span></b><b><span>Nugroho.</span></b></h1>
        <Words className="role" text="I build ~software, design ^brands and grow *digital *businesses."/>
      </div>
      <Layer by={12} className="sculpture"><Sculpture/></Layer>
    </div>
    <div className="bottom"><a href="#work"><span>↓</span> Selected work</a><a href="#skills">Explore my skills ↘</a></div>
  </section>
}

function Landscape(){
  return <svg viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="900" height="500" fill="#badbf2"/><circle cx="629" cy="136" r="81" fill="#fff8da"/>
    <path fill="#82acd2" d="M0 297L138 183 212 223 469 47 520 112 550 119 723 253 839 177 900 210V500H0Z"/>
    <path fill="#f8fcff" d="M290 169L469 47 520 112 550 119 608 165 536 139 546 168 469 101 415 162 432 116Z"/>
    <path fill="#39749e" d="M0 220L132 282 211 269 418 357 729 198 795 210 900 153V500H0Z"/>
    <path fill="#103f55" d="M0 255Q320 420 530 350L900 246V500H0Z"/>
    <path fill="#092e39" d="M0 304L509 448 900 300V500H0Z"/>
    <path d="M280 510Q650 416 513 403T543 338T625 307" stroke="#ccff72" strokeWidth="6" fill="none" strokeDasharray="12 6"/>
    <circle cx="625" cy="307" r="11" fill="#ccff72"/>
  </svg>
}

function ProjectsSection(){
  return <section id="work" className="block"><small>01 / Portfolio</small><h2>Selected work<sup>(05)</sup></h2>
    <div className="grid">{projects.map(([name,type,description,url],i)=>
      <article key={name}><div className={'print p'+i} aria-hidden="true">
        {i===0?<><Layer by={5} className="backdrop"><Landscape/></Layer><Layer by={-9} className="device"><div className="phone"><Landscape/><strong>Ndaki</strong></div></Layer></>:
        i===1?<><Layer by={6} className="backdrop"><Landscape/></Layer><Layer by={-15}><strong>ndaki.</strong></Layer></>:
        i===2?<Layer className="fanLayer" by={-12}><div className="fan">{Array.from({length:12},(_,j)=><i key={j} style={{transform:'rotate('+j*15+'deg)'}}/>)}</div></Layer>:
        i===3?<Layer by={-13}><strong>anres<span>✳</span></strong></Layer>:<><div className="rings"/><Layer by={-12}><strong>Yhoiki OS</strong></Layer></>}
      </div>
      <h3>{url?<a href={'https://'+url} target="_blank" rel="noreferrer">{name} ↗</a>:name}</h3>
      <small>{type}</small><p>{description}</p></article>)}</div>
  </section>
}

function SkillsSection(){
  return <section id="about" className="block split"><small>03 / About me</small><div>
    <h2>From identity<br/>to interface.</h2>
    <Words text="I’m Resta, founder of ~PT ~Yhoiki ~Digital ~Nusantara and an Information Technology student at ^UIN ^Salatiga. I work on both sides of a store, from the *logo on its storefront to the *code behind checkout."/>
    {[
      ['Engineering','React Native, Next.js, TypeScript, Laravel, PostgreSQL and Supabase.'],
      ['Design','Visual identity, social media graphics and interface prototypes in Illustrator, Photoshop and Figma.'],
      ['Entrepreneurship','I founded Yhoiki Community and run digital projects through PT Yhoiki Digital Nusantara.']
    ].map(([title,body])=><details key={title}><summary>{title}</summary><p>{body}</p></details>)}
  </div></section>
}

function DesignSection(){
  return <section id="design" className="block"><small>04 / Graphic design</small><h2>Visual studies.</h2>
    <div className="studies"><div className="print"><div>Type<br/>in <em>motion.</em></div></div>
    <div className="print">{Array.from({length:6},(_,i)=><span key={i}>Form</span>)}</div></div>
    <p>Two typography experiments created for this portfolio.</p></section>
}

function ContactSection(){
  return <footer id="contact" className="block"><small>05 / Contact</small>
    <h2><a href="mailto:restanugroho21@gmail.com">Let’s talk ↗</a></h2>
    <a href="mailto:restanugroho21@gmail.com">restanugroho21@gmail.com</a>
    <div className="bottom"><nav><a href="https://github.com/restanugroho">GitHub</a><a href="https://www.linkedin.com/in/resta-nugroho-622086325">LinkedIn</a><a href="https://www.instagram.com/kendotion_">Instagram</a></nav><a href="#top">Top ↑</a></div>
  </footer>
}

export default function MainPage(){
  return <Layers><main><SmoothScroll/><HeroSection/><ProjectsSection/><Stack/><SkillsSection/><DesignSection/><ContactSection/></main></Layers>
}
