'use client'

import { useEffect, useRef, useState } from 'react'

const sections = ['top', 'work', 'skills', 'about', 'design', 'contact']
export default function Nav() {
  const [current, set] = useState('top')
  const [menu, show] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const links = sections.map((id) => document.getElementById(id)!)
    const update = () => {
      const y = Math.min(innerHeight * 0.38, 290)
      const active = links
        .filter((el) => el.getBoundingClientRect().top <= y)
        .pop()
      set(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 4
          ? 'contact'
          : active?.id || 'top',
      )
      bar.current?.style.setProperty(
        '--progress',
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      )
    }
    const close = (e: Event) => {
      if (!bar.current?.contains(e.target as Node)) show(false)
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && bar.current?.contains(document.activeElement)) {
        show(false)
        trigger.current?.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', key)
    }
  }, [])
  return (
    <header ref={bar} data-home={current === 'top'} data-open={menu}>
      <a
        className="word"
        href="#top"
        aria-label="Resta home"
        onClick={() => show(false)}
      >
        resta<span>✳︎</span>
      </a>
      <button
        ref={trigger}
        className="toggle"
        aria-expanded={menu}
        aria-controls="primary"
        onClick={() => show(!menu)}
      >
        {menu ? 'Close ×' : 'Menu ☰'}
      </button>
      <nav id="primary" aria-label="Main">
        {sections.slice(1, -1).map((id) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={current === id ? 'location' : undefined}
            onClick={() => show(false)}
          >
            {id}
          </a>
        ))}
      </nav>
      <a className="talk" href="#contact" onClick={() => show(false)}>
        Let’s talk ↗
      </a>
    </header>
  )
}
