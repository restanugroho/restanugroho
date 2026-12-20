'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useMagneticMotion } from './components/MagneticLink'
import { OpeningCurve } from './Opening'
import styles from './Hero.module.css'

function SidebarLink({ href, children }: { href: string; children: string }) {
  const { x, y, enter, follow, reset } = useMagneticMotion()
  return (
    <a href={href} aria-current={href === '#top' ? 'page' : undefined}
      onPointerEnter={enter} onPointerMove={follow}
      onPointerLeave={event => reset(event.currentTarget)}
      onPointerCancel={event => reset(event.currentTarget)}
      onBlur={event => reset(event.currentTarget)}
    >
      <motion.span style={{ x, y }}>{children}</motion.span>
    </a>
  )
}

function MagneticMenu({ close = false }: { close?: boolean }) {
  const { x, y, enter, follow, reset } = useMagneticMotion()
  const iconX = useTransform(x, value => value * .6)
  const iconY = useTransform(y, value => value * .6)

  return (
    <button className={styles.menu} inert={!close} type="button" aria-label={close ? 'Close menu' : 'Menu'} popoverTarget="compact-nav"
      onPointerEnter={enter}
      onPointerMove={follow}
      onPointerLeave={event => reset(event.currentTarget)}
      onPointerCancel={event => reset(event.currentTarget)}
      onBlur={event => reset(event.currentTarget)}
    >
      <motion.span className={styles.circle} style={{ x, y }} aria-hidden="true">
        <motion.span className={styles.bars} style={{ x: iconX, y: iconY }} />
      </motion.span>
    </button>
  )
}

export default function HeroScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = root.current!
    const hero = container.querySelector<HTMLElement>('section')!
    const about = container.querySelector<HTMLElement>('#about')!
    const bio = about.querySelector('p')!
    const letters = Array.from(bio.querySelectorAll<HTMLSpanElement>('span > span'))
    const fadeLength = 4
    const weightDelay = 10
    const weightLength = 8
    const trail = weightDelay + weightLength
    const highlights = bio.querySelectorAll<HTMLElement>('[data-end]')
    let visible = letters.length
    let activeWord: HTMLElement | null = null
    const header = hero.querySelector('header')!
    const track = hero.querySelector<HTMLElement>('h1 > span')!
    const portrait = hero.querySelector<HTMLElement>('.' + styles.portrait)!
    const menu = container.querySelector('button')!
    const links = container.querySelector<HTMLElement>('#compact-nav')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (n: number) => Math.min(1, Math.max(0, n))
    const smooth = (n: number) => {
      const t = clamp(n)
      return t * t * (3 - 2 * t)
    }
    let last = window.scrollY
    let frame = 0
    let momentum = 0
    let lastScroll = 0
    let lastTick = 0
    let direction = -1
    let speed = 1
    let target = 1
    let phase = 0
    let hovering = false

    function animateName(now: number) {
      momentum = 0
      if (reduced.matches) {
        track.style.removeProperty('transform')
        return
      }
      const elapsed = Math.min(50, Math.max(0, now - lastTick))
      lastTick = now
      const coasting = now - lastScroll > 80
      const goal = coasting ? 1 : target
      speed += (goal - speed) * (1 - Math.exp(-elapsed / (coasting ? 180 : 45)))
      const rate = hovering && last === 0 ? 5 : speed
      // Four identical copies let us wrap one name width in either direction.
      phase = (phase + direction * rate * elapsed / 19000 + 1) % 1
      track.style.transform = 'translateX(' + ((phase - 1) * 25) + '%)'
      momentum = requestAnimationFrame(animateName)
    }

    function enter(event: PointerEvent) {
      hovering = event.pointerType === 'mouse'
    }
    function leave() {
      hovering = false
    }
    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const distance = container.offsetHeight - about.offsetHeight
      const start = hero.offsetHeight * .46
      const reveal = reduced.matches ? 1 : clamp((y - start) / Math.max(1, distance * .95 - start))
      const position = reveal * (letters.length + trail - 1)
      const count = Math.min(letters.length, Math.ceil(position))
      // Weight follows the cursor at a fixed character distance in both directions.
      for (let i = Math.max(0, Math.min(visible, count) - trail); i < Math.max(visible, count); i++) {
        letters[i].hidden = i >= count
        const distance = position - i
        letters[i].style.opacity = String(smooth(distance / fadeLength))
        const weight = smooth((distance - weightDelay) / weightLength)
        letters[i].style.fontWeight = String(Math.round(200 + 300 * weight))
      }
      visible = count
      highlights.forEach(part => part.toggleAttribute('data-highlight', position >= Number(part.dataset.end) + trail - 1))
      const word = reveal < 1 ? letters[count - 1]?.parentElement ?? null : null
      if (word !== activeWord) {
        activeWord?.removeAttribute('data-active')
        word?.setAttribute('data-active', '')
        activeWord = word
      }
      bio.toggleAttribute('data-typing', !!word)
      about.style.setProperty('--bio-opacity', String(clamp(reveal * 18)))
      const progress = clamp(y / hero.offsetHeight)
      const p = reduced.matches ? 0 : progress
      const compact = progress > .1
      header.inert = compact
      menu.inert = !compact
      if (!compact && links.matches(':popover-open')) links.hidePopover()
      hero.toggleAttribute('data-moving', y > 0)
      container.toggleAttribute('data-about', progress >= .97)
      const style = hero.style
      style.setProperty('--lift', `${-Math.min(1, p * 2) * 68}svh`)
      style.setProperty('--side-opacity', String(clamp(1 - p * 2.5)))
      style.setProperty('--name-opacity', String(clamp(1.5 - p * 2.5)))
      style.setProperty('--white', String(clamp((p - .12) / .35)))
      style.setProperty('--zoom', String(1 + 6 * p ** 3))
      container.style.setProperty('--wash', String(clamp((p - .72) / .25)))

      if (y !== last && !reduced.matches) {
        const now = performance.now()
        const dt = Math.max(8, Math.min(60, now - lastScroll))
        direction = Math.sign(y - last)
        target = 1 + Math.min(7, Math.abs(y - last) * 1000 / dt / 350)
        speed = Math.max(speed, target)
        lastScroll = now
      }
      if (!momentum && !reduced.matches) momentum = requestAnimationFrame(animateName)
      last = y
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    portrait.addEventListener('pointerenter', enter)
    portrait.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    return () => {
      portrait.removeEventListener('pointerenter', enter)
      portrait.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(momentum)
      for (const letter of letters) {
        letter.hidden = false
        letter.style.removeProperty('opacity')
        letter.style.removeProperty('font-weight')
      }
      activeWord?.removeAttribute('data-active')
      bio.removeAttribute('data-typing')
      highlights.forEach(part => part.removeAttribute('data-highlight'))
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <div id="top" ref={root} className={styles.scene}>
      {children}
      <MagneticMenu />
      <nav id="compact-nav" popover="auto" className={styles.links} aria-label="Navigation"
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) e.currentTarget.hidePopover()
        }}>
        <MagneticMenu close />
        <div className={styles.drawer}>
          <OpeningCurve className={styles.drawerCurve} />
          <div className={styles.items}>
            <p>Navigation</p>
            <SidebarLink href="#top">Home</SidebarLink>
            <SidebarLink href="#about">About</SidebarLink>
            <SidebarLink href="#project">Project</SidebarLink>
            <SidebarLink href="mailto:restanugroho21@gmail.com">Contact</SidebarLink>
            <div className={styles.socials}>
              <p>Socials</p>
              <SidebarLink href="https://www.linkedin.com/in/restanugroho">LinkedIn</SidebarLink>
              <SidebarLink href="https://wa.me/6281328608503">WhatsApp</SidebarLink>
              <SidebarLink href="https://www.instagram.com/kendotion_">Instagram</SidebarLink>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
