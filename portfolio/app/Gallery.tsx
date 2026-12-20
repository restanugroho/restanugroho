'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export function Gallery({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const goto = useRef((i: number) => {})
  useEffect(() => {
    const root = ref.current!
    const track = root.querySelector<HTMLElement>('.track')!
    const viewport = track.parentElement!
    const media = matchMedia(
      '(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion:no-preference)',
    )
    let bar = 0,
      distance = 0,
      step = 0,
      position = 0,
      fromWheel = false,
      delay = 0
    function sync() {
      if (!media.matches) return
      const offset = root.getBoundingClientRect().top - bar
      position = Math.max(0, Math.min(distance, -offset))
      track.style.transform = 'translate3d(' + -position + 'px,0,0)'
      setIndex(Math.round(position / step))
    }
    function measure() {
      root.classList.toggle('horizontal', media.matches)
      if (!media.matches) {
        root.style.removeProperty('height')
        track.style.removeProperty('transform')
        return
      }
      bar =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 0
      step =
        (track.children[1] as HTMLElement).offsetLeft -
        (track.children[0] as HTMLElement).offsetLeft
      distance = step * (track.children.length - 2)
      root.style.height = viewport.parentElement!.offsetHeight + distance + 'px'
      sync()
    }
    function jump(i: number) {
      if (!media.matches) return
      const target =
        window.scrollY +
        root.getBoundingClientRect().top -
        bar +
        Math.max(0, Math.min(i * step, distance))
      window.dispatchEvent(new CustomEvent('gallerySeek', { detail: target }))
    }
    goto.current = jump
    function wheel() {
      fromWheel = true
    }
    function cancel() {
      fromWheel = false
      clearTimeout(delay)
    }
    function scroll() {
      sync()
      if (!media.matches || !fromWheel) return
      clearTimeout(delay)
      delay = window.setTimeout(() => {
        fromWheel = false
        const i = Math.round(position / step)
        if (
          position > 0 &&
          position < distance &&
          Math.abs(position - i * step) < step * 0.22
        )
          jump(i)
      }, 150)
    }
    function focus(e: FocusEvent) {
      const card = (e.target as Element).closest('article')
      if (
        !card ||
        !media.matches ||
        !(e.target as Element).matches(':focus-visible')
      )
        return
      const n = Array.from(track.children).indexOf(card)
      if (n * step < position - 2 || n * step > position + step + 2) jump(n)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    let disposed = false
    const anchor = location.hash.slice(1)
    document.fonts.ready.then(() => {
      if (disposed) return
      measure()
      if (anchor && location.hash === '#' + anchor) {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
      }
    })
    measure()
    track.addEventListener('focusin', focus)
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pointerdown', cancel)
    media.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    return () => {
      disposed = true
      cancel()
      observer.disconnect()
      track.removeEventListener('focusin', focus)
      media.removeEventListener('change', measure)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', measure)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('pointerdown', cancel)
    }
  }, [])
  return (
    <section ref={ref} id="work">
      <div className="workInner">
        <div className="workHeader">
          <div>
            <small>01 / Portfolio</small>
            <h2>
              Selected work<sup>(05)</sup>
            </h2>
          </div>
          <div className="arrows">
            <button
              aria-label="Previous projects"
              disabled={index === 0}
              onClick={() => goto.current(index - 1)}
            >
              ←
            </button>
            <button
              aria-label="Next projects"
              disabled={index === 3}
              onClick={() => goto.current(index + 1)}
            >
              →
            </button>
          </div>
        </div>
        <div className="window">
          <div className="track">{children}</div>
        </div>
      </div>
    </section>
  )
}
