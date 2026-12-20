'use client'

import Link from 'next/link'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, type PointerEvent } from 'react'
import styles from './Hero.module.css'

const spring = { stiffness: 520, damping: 36, mass: .6 }

export default function AboutLink() {
  const left = useMotionValue(0)
  const top = useMotionValue(0)
  const x = useSpring(left, spring)
  const y = useSpring(top, spring)
  const lens = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const glass = lens.current!
    const link = glass.closest('a')!
    const bio = link.previousElementSibling as HTMLElement
    const copy = document.createElement('span')
    copy.className = styles.bio
    glass.append(copy)
    let frame = 0
    let dirty = true

    function paint() {
      frame = 0
      if (!link.hasAttribute('data-follow')) return
      const origin = link.getBoundingClientRect()
      const cx = origin.left + origin.width / 2 + x.get()
      const cy = origin.top + origin.height / 2 + y.get()
      const bounds = bio.getBoundingClientRect()
      const margin = link.hasAttribute('data-zoom') ? 14 : 5
      const overText = cy >= bounds.top - margin && cy <= bounds.bottom + margin &&
        Array.from(bio.children).some(word => Array.from(word.getClientRects()).some(
          rect => rect.width > 0 && cx >= rect.left - margin && cx <= rect.right + margin &&
            cy >= rect.top - margin && cy <= rect.bottom + margin
        ))
      link.toggleAttribute('data-zoom', overText)

      // Mirror the live typing animation, including letter weights and highlights.
      if (dirty) {
        copy.replaceChildren(...Array.from(bio.children, word => word.cloneNode(true)))
        copy.toggleAttribute('data-typing', bio.hasAttribute('data-typing'))
        dirty = false
      }
      copy.style.width = bounds.width + 'px'
      copy.style.transform = `scale(1.8) translate(${bounds.left - cx}px, ${bounds.top - cy}px)`
    }

    function schedule() {
      if (!frame && link.hasAttribute('data-follow')) frame = requestAnimationFrame(paint)
    }
    const stopX = x.on('change', schedule)
    const stopY = y.on('change', schedule)
    const observer = new MutationObserver(() => {
      dirty = true
      schedule()
    })
    observer.observe(bio, { attributes: true, subtree: true })
    window.addEventListener('resize', schedule)
    return () => {
      stopX()
      stopY()
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      copy.remove()
    }
  }, [x, y])

  function reset(link: HTMLAnchorElement) {
    link.removeAttribute('data-follow')
    link.removeAttribute('data-zoom')
    left.set(0)
    top.set(0)
  }

  function follow(event: PointerEvent<HTMLAnchorElement>) {
    const link = event.currentTarget
    if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      return reset(link)
    }
    const rect = link.getBoundingClientRect()
    link.setAttribute('data-follow', '')
    left.set(event.clientX - rect.left - rect.width / 2)
    top.set(event.clientY - rect.top - rect.height / 2)
  }

  return (
    <Link href="/about" className={styles.aboutLink} onPointerMove={follow}
      onPointerLeave={event => reset(event.currentTarget)}
      onPointerCancel={event => reset(event.currentTarget)}
      onFocus={event => reset(event.currentTarget)}>
      <motion.span className={styles.circle} style={{ x, y }}>
        <span>About</span>
        <span ref={lens} className={styles.lens} aria-hidden="true" />
      </motion.span>
    </Link>
  )
}
