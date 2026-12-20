import type { ReactNode } from 'react'
import gsap from 'gsap'

// Keep an entire word together when its letters rise through the mask.
export function Title({
  text,
  children,
}: {
  text: string
  children?: ReactNode
}) {
  return (
    <h2 className="kinetic">
      <span className="srTitle">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            <span className="mask">
              {Array.from(word, (letter, n) => (
                <span key={n} className="glyph">
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      {children}
    </h2>
  )
}

export function Rosette() {
  return (
    <div className="rosette" aria-hidden="true">
      <svg
        viewBox="-160 -160 320 320"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        {[0, 1].map((group) => (
          <g key={group}>
            {Array.from({ length: 22 }, (_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-58"
                rx="39"
                ry="87"
                transform={'rotate(' + ((i * 360) / 22 + group * 8.18) + ')'}
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

export function chapterMotion() {
  const desktop = () => innerWidth > 760
  const entry = (
    trigger: string | Element,
    start = 'top 94%',
    end = 'top 52%',
  ) => ({
    trigger,
    start,
    end,
    scrub: 0.32,
    invalidateOnRefresh: true,
  })
  // Split the name and slow the sculpture independently of page movement.
  gsap
    .timeline({
      scrollTrigger: entry('.hero', 'top top', 'bottom top'),
      defaults: { ease: 'none', duration: 1 },
    })
    .to('.hero .type', { y: () => innerHeight * (desktop() ? 0.24 : 0.15) }, 0)
    .to('.hero h1 b:first-child', { xPercent: -26, opacity: 0.14 }, 0)
    .to('.hero h1 b:last-child', { xPercent: 16, color: '#caff85' }, 0)
    .to('.hero .role', { yPercent: -60, opacity: 0, duration: 0.62 }, 0)
    .to(
      '.hero .object',
      { yPercent: () => (desktop() ? 14 : 4), rotation: -22 },
      0,
    )
    .to('.hero .bottom', { yPercent: 85, opacity: 0, duration: 0.42 }, 0)

  gsap.utils.toArray<HTMLElement>('.kinetic').forEach((title) => {
    const trigger = title.closest('section')!
    const chars = title.querySelectorAll('.glyph')
    const timeline = gsap.timeline({
      scrollTrigger: entry(trigger, 'top 97%', 'top 39%'),
    })
    timeline.fromTo(
      chars,
      { yPercent: 118, rotation: 9, opacity: 0.2, color: '#4671ff' },
      {
        yPercent: 0,
        rotation: 0,
        opacity: 1,
        color: '#091739',
        ease: 'power2.out',
        duration: 1,
        stagger: 0.067,
      },
    )
    timeline.from(
      title,
      {
        x: () => Math.min(innerWidth * 0.075, 110),
        ease: 'power2.out',
        duration: 1.6,
      },
      0,
    )
  })

  // Use the section as trigger, not the moving object, to avoid measuring its own transform.
  gsap.fromTo(
    '.workHeader .arrows',
    { x: -30, opacity: 0.2 },
    { x: 0, opacity: 1, scrollTrigger: entry('#work') },
  )
  gsap.fromTo(
    '.window',
    { y: () => innerHeight * 0.12, clipPath: 'inset(8% 5% 0% round 20px)' },
    {
      y: 0,
      clipPath: 'inset(0% 0% 0% round 0px)',
      ease: 'power2.out',
      scrollTrigger: entry('#work', 'top 91%', 'top 28%'),
    },
  )
  gsap.fromTo(
    '.zoomFrame',
    { yPercent: 17, scale: 0.76, rotation: 7 },
    {
      yPercent: 0,
      scale: 1,
      rotation: 0,
      ease: 'power2.out',
      scrollTrigger: entry('.stack', 'top 92%', 'top 27%'),
    },
  )
  gsap.from('.readout', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: entry('.instrument', 'top 89%', 'top 44%'),
  })
  gsap.fromTo(
    '.stack .kinetic',
    { yPercent: 0 },
    {
      yPercent: 38,
      ease: 'none',
      scrollTrigger: entry('.stack', 'top top', 'bottom top'),
    },
  )

  gsap.fromTo(
    '.split .line',
    { xPercent: (i) => (i === 0 ? -12 : 10), yPercent: 58, opacity: 0.22 },
    {
      xPercent: 0,
      yPercent: 0,
      opacity: 1,
      stagger: 0.15,
      scrollTrigger: entry('.split', 'top 94%', 'top 46%'),
    },
  )
  gsap.fromTo(
    '.fill',
    { '--amount': '0%' },
    {
      '--amount': '100%',
      stagger: 0.42,
      duration: 1,
      ease: 'none',
      scrollTrigger: entry('.split', 'top 77%', 'top 21%'),
    },
  )
  gsap.fromTo(
    '.rosette svg',
    { rotation: -95, scale: 0.64 },
    {
      rotation: 95,
      scale: 1.07,
      ease: 'none',
      scrollTrigger: entry('.split', 'top bottom', 'bottom top'),
    },
  )
  gsap.to('.rosette g:last-child', {
    rotate: -210,
    transformOrigin: '50% 50%',
    ease: 'none',
    scrollTrigger: entry('.split', 'top bottom', 'bottom top'),
  })
  // Reading progress follows actual paragraph position, including after a resize.
  const words = gsap.utils.toArray<HTMLElement>('.split .words span')
  // A single shared playhead keeps the sweep in reading order on reversal.
  words.forEach((word, i) => word.style.setProperty('--index', String(i)))
  gsap.fromTo(
    '.split .words',
    { '--read': 0 },
    {
      '--read': words.length + 3,
      ease: 'none',
      scrollTrigger: entry('.split .words', 'top 90%', 'bottom 75%'),
    },
  )
  gsap.utils.toArray<HTMLElement>('.split details').forEach((row) => {
    gsap.from(row, {
      xPercent: 8,
      opacity: 0.25,
      scrollTrigger: entry(row, 'top 98%', 'top 76%'),
    })
  })

  gsap.utils.toArray<HTMLElement>('.studies .print').forEach((print, i) => {
    gsap.fromTo(
      print,
      { clipPath: 'inset(14% 6% 12% 6%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scrollTrigger: entry(print, 'top 97%', 'top 53%'),
      },
    )
    gsap.fromTo(
      print.firstElementChild,
      { yPercent: i ? -12 : 24, scale: i ? 0.74 : 1.15 },
      {
        yPercent: i ? 12 : -18,
        scale: i ? 1.24 : 0.95,
        ease: 'none',
        scrollTrigger: entry(print, 'top bottom', 'bottom top'),
      },
    )
  })
  gsap.to('#design .kinetic', {
    yPercent: 28,
    ease: 'none',
    scrollTrigger: entry('#design', 'top top', 'bottom top'),
  })
  gsap.fromTo(
    '.studies em',
    { xPercent: -14 },
    {
      xPercent: 12,
      ease: 'none',
      scrollTrigger: entry('.studies', 'top bottom', 'bottom top'),
    },
  )
  gsap.from('#design>p', {
    x: () => innerWidth * 0.07,
    opacity: 0.3,
    scrollTrigger: entry('#design>p', 'top 98%', 'top 78%'),
  })
  gsap.fromTo(
    '.contactWord',
    { yPercent: 115, rotation: 5 },
    {
      yPercent: 0,
      rotation: 0,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: entry('footer', 'top 98%', 'clamp(top 36%)'),
    },
  )
  gsap.fromTo(
    'footer>a',
    { xPercent: 24, opacity: 0.3 },
    {
      xPercent: 0,
      opacity: 1,
      scrollTrigger: entry('footer', 'top 93%', 'clamp(top 34%)'),
    },
  )
}
