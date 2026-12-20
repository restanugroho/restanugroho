'use client'

import { animate, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useRef, type ComponentPropsWithoutRef, type PointerEvent } from 'react'
import styles from './MagneticLink.module.css'

const dotSpring = { stiffness: 145, damping: 19, mass: 0.95 }
const spring = { type: 'spring', stiffness: 245, damping: 20, mass: 0.75 } as const
const pull = { ...spring, damping: 28 }
const release = { ...spring, stiffness: 205, damping: 10, mass: 0.9, velocity: 0 }

export function useMagneticMotion(bounceOnRelease = true) {
  function enter(event: PointerEvent<HTMLElement>) {
    entry.current = { x: event.clientX, y: event.clientY, strength: 0 }
  }

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dotX = useSpring(0, dotSpring)
  const dotY = useSpring(0, dotSpring)
  const entry = useRef<{ x: number; y: number; strength: number } | null>(null)
  const reduced = useReducedMotion()

  function follow(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    let strength = 1
    if (bounceOnRelease) {
      const start = entry.current
      if (!start) return
      const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y)
      if (distance < 3 && !event.currentTarget.hasAttribute('data-pulled')) return
      event.currentTarget.setAttribute('data-pulled', '')
      start.strength = Math.max(start.strength, Math.min(1, distance / 24))
      strength = start.strength
    }
    const box = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - box.left - box.width / 2
    const dy = event.clientY - box.top - box.height / 2
    const tracking = bounceOnRelease ? pull : spring
    animate(x, dx * 0.3 * strength, tracking)
    animate(y, dy * 0.35 * strength, tracking)
    dotX.set(dx * 0.15 * strength)
    dotY.set(dy * 0.22 * strength)
  }

  function reset(link: HTMLElement) {
    entry.current = null
    if (bounceOnRelease && !link.hasAttribute('data-pulled')) return
    link.removeAttribute('data-pulled')
    const transition = bounceOnRelease ? release : spring
    if (reduced) {
      x.jump(0)
      y.jump(0)
    } else {
      animate(x, 0, transition)
      animate(y, 0, transition)
    }
    dotX.set(0)
    dotY.set(0)
  }

  return { x, y, dotX, dotY, reduced, enter, follow, reset }
}

type MagneticLinkProps = ComponentPropsWithoutRef<'a'> & { href: string; hoverLabel?: string; rotatingIcon?: string; bounceOnRelease?: boolean; showDot?: boolean }

export default function MagneticLink({ className, children, hoverLabel, rotatingIcon, showDot = true, bounceOnRelease = true, ...props }: MagneticLinkProps) {
  const { x, y, dotX, dotY, reduced, enter, follow, reset } = useMagneticMotion(bounceOnRelease)

  return (
    <a
      {...props}
      className={[styles.link, className].filter(Boolean).join(' ')}
      data-release={(bounceOnRelease && !reduced) || undefined}
      onPointerEnter={event => {
        enter(event)
        props.onPointerEnter?.(event)
      }}
      onPointerMove={event => {
        follow(event)
        props.onPointerMove?.(event)
      }}
      onPointerLeave={event => {
        reset(event.currentTarget)
        props.onPointerLeave?.(event)
      }}
      onPointerCancel={event => {
        reset(event.currentTarget)
        props.onPointerCancel?.(event)
      }}
      onBlur={event => {
        reset(event.currentTarget)
        props.onBlur?.(event)
      }}
    >
      <motion.span style={{ x, y }} className={styles.label}>
        {rotatingIcon && <span className={styles.icon}>{rotatingIcon}</span>}
        {hoverLabel ? (
          <span className={styles.swap}>
            <span>{children}</span>
            <span aria-hidden="true">{hoverLabel}</span>
          </span>
        ) : children}
      </motion.span>
      {showDot && <motion.span className={styles.dot} aria-hidden="true" style={{ x: dotX, y: dotY }} />}
    </a>
  )
}

