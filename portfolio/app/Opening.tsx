'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from './Opening.module.css'

export default function Opening() {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const cover = ref.current!
    const [lift] = cover.getAnimations()
    if (
      !lift ||
      location.hash ||
      window.scrollY > 0 ||
      lift.playState === 'finished'
    ) {
      cover.hidden = true
      return
    }

    // Sync to the curtain's CSS clock, even if hydration arrived late.
    const timing = lift.effect!.getTiming()
    const revealAt = (timing.delay ?? 0) + Number(timing.duration) * 0.37
    const wait = Math.max(0, revealAt - Number(lift.currentTime)) / 1000
    const enter = gsap
      .timeline({ delay: wait })
      .fromTo(
        'h1 span',
        { yPercent: 108 },
        { yPercent: 0, duration: 0.78, ease: 'power4.out', stagger: 0.075 },
      )
      .fromTo(
        '.hero .role span',
        { opacity: 0, y: 9, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          ease: 'power2.out',
          duration: 0.48,
          stagger: 0.045,
        },
        0.17,
      )

    const listeners = new AbortController()
    const options = { passive: true, signal: listeners.signal }
    function dismiss() {
      cover.hidden = true
      listeners.abort()
    }
    function skip() {
      dismiss()
      enter.progress(1)
    }
    function onScroll() {
      if (scrollY > 0) skip()
    }
    window.addEventListener('scroll', onScroll, options)
    window.addEventListener('wheel', skip, options)
    window.addEventListener('touchmove', skip, options)
    window.addEventListener('keydown', skip, options)
    window.addEventListener('hashchange', skip, options)
    cover.addEventListener('click', skip, options)
    lift.addEventListener('finish', dismiss, options)
    lift.addEventListener('cancel', skip, options)
    return () => {
      listeners.abort()
      enter.revert()
    }
  }, [])

  return (
    <button
      type="button"
      className={styles.cover}
      ref={ref}
      aria-label="Skip intro"
    >
      <span className={styles.sheet} aria-hidden="true">
        {[0, 1].map((side) => (
          <svg
            key={side}
            className={styles.orbit}
            viewBox="-320 -320 640 640"
            fill="none"
            stroke="currentColor"
          >
            {Array.from({ length: 28 }, (_, i) => (
              <ellipse
                key={i}
                rx={293 - i * 3.7}
                ry={155 - i * 2.5}
                transform={'rotate(' + (i * 2.6 - 36) + ')'}
              />
            ))}
          </svg>
        ))}
        <span className={styles.mark}>
          <span className={styles.mask}>
            {Array.from('resta', (letter, i) => (
              <span
                key={letter}
                style={{ animationDelay: 0.06 + i * 0.059 + 's' }}
              >
                {letter}
              </span>
            ))}
          </span>
          <svg
            className={styles.star}
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            {[0, 45, 90, 135].map((angle) => (
              <rect
                x="44"
                y="2"
                width="12"
                height="96"
                transform={'rotate(' + angle + ' 50 50)'}
                key={angle}
              />
            ))}
          </svg>
        </span>
        <span className={styles.skip}>Skip intro ↗</span>
      </span>
    </button>
  )
}
