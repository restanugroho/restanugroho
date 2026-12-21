'use client'

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { useMotionValueEvent } from 'framer-motion'
import { useMagneticMotion } from './components/MagneticLink'
import './keyboard.css'

type Skill = {
  key: string
  name: string
  description: string
  path: string
  label?: string
  color: string
}

function MagneticKey(props: ComponentPropsWithoutRef<'button'>) {
  const ref = useRef<HTMLButtonElement>(null)
  const { x, y, enter, follow, reset } = useMagneticMotion()
  useMotionValueEvent(x, 'change', value => {
    if (ref.current) ref.current.dataset.pullX = value.toFixed(2)
  })
  useMotionValueEvent(y, 'change', value => {
    if (ref.current) ref.current.dataset.pullY = value.toFixed(2)
  })
  return (
    <button {...props} ref={ref} onPointerEnter={enter} onPointerMove={follow}
      onPointerLeave={event => { reset(event.currentTarget); props.onPointerLeave?.(event) }}
      onPointerCancel={event => { reset(event.currentTarget); props.onPointerCancel?.(event) }}
      onBlur={event => reset(event.currentTarget)} />
  )
}

function skipSkills() {
  const next = document.getElementById('project')
  if (!next) return
  next.focus({ preventScroll: true })
  next.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

export default function Keyboard({ skills }: { skills: Skill[] }) {
  const board = useRef<HTMLDivElement>(null)
  const [index, select] = useState(0)
  const [pressed, press] = useState(-1)
  const current = skills[index]

  function choose(i: number) {
    select(i)
    board.current?.dispatchEvent(new CustomEvent('skill-select', { bubbles: true, detail: i }))
  }

  useEffect(() => {
    const pad = board.current!
    const instrument = pad.parentElement!
    const syncSelection = () => select(Number(instrument.dataset.skill ?? 0))
    const selection = new MutationObserver(syncSelection)
    selection.observe(instrument, { attributeFilter: ['data-skill'] })
    syncSelection()
    let disposed = false
    let close = () => {}
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import('./keyscene').then(({ mount }) => {
        if (!disposed) close = mount(pad)
      }).catch(() => { /* The CSS keycaps work without WebGL. */ })
    }, { rootMargin: '400px' })
    observer.observe(pad)

    function type(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.repeat || e.isComposing ||
        pad.closest('[inert]') || document.querySelector('#compact-nav:popover-open') ||
        (e.target instanceof HTMLElement && e.target.matches('input, textarea, select, [contenteditable]'))) return
      if (e.key === 'Enter') {
        if (e.target instanceof HTMLElement && e.target.closest('a,button')) return
        e.preventDefault()
        skipSkills()
        return
      }
      const i = skills.findIndex(skill => skill.key === e.key.toUpperCase())
      if (i < 0) return
      choose(i)
      press(i)
      clearTimeout(timer)
      timer = window.setTimeout(() => press(-1), 180)
    }

    window.addEventListener('keydown', type)
    return () => {
      disposed = true
      observer.disconnect()
      close()
      selection.disconnect()
      clearTimeout(timer)
      window.removeEventListener('keydown', type)
    }
  }, [skills])

  return (
    <>
    <div className="instrument">
      <div className="pad" ref={board} role="group" aria-label="Technology keyboard">
        <canvas aria-hidden="true" />
        {skills.map((skill, i) => (
          <MagneticKey key={skill.key} type="button" aria-label={skill.name}
            aria-keyshortcuts={skill.key} aria-pressed={i === index}
            data-down={i === pressed} onClick={() => choose(i)}
            onPointerDown={() => press(i)} onPointerUp={() => press(-1)}
            onPointerLeave={() => press(-1)} onPointerCancel={() => press(-1)}>
            <svg viewBox="0 0 24 24" fill={skill.color} aria-hidden="true">
              {skill.label ? (
                <text x="12" y="18.5" textAnchor="middle" fontSize="18" fontWeight="700" letterSpacing="-.8">
                  {skill.label}
                </text>
              ) : <path d={skill.path} />}
            </svg>
          </MagneticKey>
        ))}
      </div>
      <div className="keyInfo" aria-live="polite">
        <strong>{current.name}</strong>
        <p>{current.description}</p>
      </div>
    </div>
    <button className="skipSkills" type="button" aria-keyshortcuts="Enter" onClick={skipSkills}>
      Skip <kbd>Enter ↵</kbd>
    </button>
    </>
  )
}
