'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { layout } from './keylayout'
import { Words } from './Words'

type Skill = {
  key: string
  name: string
  group: string
  description: string
  path: string
  color: string
}

export default function Keyboard({ skills }: { skills: Skill[] }) {
  const area = useRef<HTMLDivElement>(null)
  const board = useRef<HTMLDivElement>(null)
  const [index, select] = useState(0)
  const [pressed, press] = useState(-1)
  const timer = useRef<number>(0)
  const reduced = useReducedMotion()
  const [zoom, magnify] = useState(false)
  const [open, toggle] = useState(false)
  const current = skills[index]

  useEffect(() => {
    const root = area.current!,
      pad = board.current!
    let close = () => {},
      disposed = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        import('./keyscene')
          .then(({ mount }) => {
            if (!disposed) close = mount(pad)
          })
          .catch(() => {
            /* The HTML keys remain usable without WebGL. */
          })
      },
      { rootMargin: '350px' },
    )
    observer.observe(root)
    function type(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.repeat ||
        e.isComposing ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.matches('input,textarea,select')))
      )
        return
      const rect = pad.getBoundingClientRect()
      if (
        rect.top + rect.height / 2 < 0 ||
        rect.top + rect.height / 2 > innerHeight
      )
        return
      const i = skills.findIndex((s) => s.key === e.key.toUpperCase())
      if (i < 0) {
        const key = e.key === ' ' ? 'resta ✳' : e.key
        const cap = Array.from(
          pad.querySelectorAll<HTMLElement>('span[data-cap]'),
        ).find((el) => el.textContent?.toUpperCase() === key.toUpperCase())
        if (cap) {
          cap.dataset.down = 'true'
          window.setTimeout(() => {
            delete cap.dataset.down
          }, 160)
        }
      }
      if (i >= 0) {
        select(i)
        press(i)
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => press(-1), 170)
      }
    }
    window.addEventListener('keydown', type)
    return () => {
      disposed = true
      close()
      observer.disconnect()
      clearTimeout(timer.current)
      window.removeEventListener('keydown', type)
    }
  }, [skills])

  return (
    <div className="instrument" ref={area}>
      <div className="zoomFrame" data-zoom={zoom}>
        <div
          className="pad"
          ref={board}
          role="group"
          data-open={open}
          aria-label="Technology keyboard"
        >
          <canvas aria-hidden="true" />
          {layout.map(({ label, width, x, y }, k) => {
            const i = skills.findIndex((skill) => skill.key === label)
            const s = skills[i]
            const style = {
              width: (width - 0.045) * 5.31 + '%',
              left: 50 + x * 5.31 + '%',
              top: 49 - y * 11.9 + '%',
            }
            if (label === 'Dial')
              return (
                <button
                  key={k}
                  className="dial"
                  data-cap=""
                  style={style}
                  aria-label="Toggle exploded view"
                  aria-pressed={open}
                  onClick={() => {
                    magnify(false)
                    toggle((v) => !v)
                  }}
                >
                  <i />
                </button>
              )
            if (!s)
              return (
                <span
                  key={k}
                  data-cap=""
                  aria-hidden="true"
                  onPointerDown={(e) => {
                    e.currentTarget.dataset.down = 'true'
                  }}
                  onPointerUp={(e) => {
                    delete e.currentTarget.dataset.down
                  }}
                  onPointerLeave={(e) => {
                    delete e.currentTarget.dataset.down
                  }}
                  onPointerCancel={(e) => {
                    delete e.currentTarget.dataset.down
                  }}
                  className={
                    ['Enter', '↑', '←', '↓', '→', 'resta ✳'].includes(label)
                      ? 'accent'
                      : ''
                  }
                  style={style}
                >
                  {label}
                </span>
              )
            return (
              <button
                key={k}
                data-cap=""
                type="button"
                style={style}
                aria-label={s.name + ' (' + s.key + ')'}
                aria-pressed={i === index}
                aria-keyshortcuts={s.key}
                data-down={i === pressed}
                onClick={() => select(i)}
                onPointerDown={() => press(i)}
                onPointerUp={() => press(-1)}
                onPointerCancel={() => press(-1)}
                onPointerLeave={() => press(-1)}
              >
                <span>{s.key}</span>
                <svg viewBox="0 0 24 24" fill={s.color} aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </button>
            )
          })}
        </div>
      </div>
      <div className="boardControls">
        <button
          className="zoomToggle"
          type="button"
          aria-pressed={zoom}
          onClick={() => {
            magnify(!zoom)
            toggle(false)
          }}
        >
          {zoom ? 'Full keyboard −' : 'Zoom keys +'}
        </button>
        <span>Type a letter or tap an icon</span>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => {
            magnify(false)
            toggle((v) => !v)
          }}
        >
          {open ? 'Assemble ↓' : 'Exploded view ↑'}
        </button>
      </div>
      <div className="readout">
        <div aria-live="polite" aria-atomic="true">
          <motion.div
            key={current.key}
            initial={reduced ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div>
              <small>
                {current.key} / {current.group}
              </small>
              <h3 aria-label={current.name}>
                {Array.from(current.name).map((letter, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.03, delay: i * 0.032 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </h3>
            </div>
            <Words text={current.description} fast />
          </motion.div>
        </div>
        <div className="arrows">
          <button
            aria-label="Previous skill"
            onClick={() => select((index + skills.length - 1) % skills.length)}
          >
            ←
          </button>
          <button
            aria-label="Next skill"
            onClick={() => select((index + 1) % skills.length)}
          >
            →
          </button>
        </div>
      </div>
      <select
        aria-label="Choose technology"
        value={index}
        onChange={(e) => select(Number(e.target.value))}
      >
        {skills.map((s, i) => (
          <option key={s.key} value={i}>
            {s.key} · {s.name}
          </option>
        ))}
      </select>
    </div>
  )
}
