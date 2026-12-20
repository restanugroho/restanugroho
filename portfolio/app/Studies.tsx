'use client'

import { useEffect, useRef } from 'react'

// Paint only the requested frame on the same surface.
function paint(c: CanvasRenderingContext2D, index: number) {
  c.clearRect(0, 0, 512, 512)
  c.save()
  const t = index / 47
  c.translate(256, 256)
  c.rotate(Math.PI * t)
  for (let j = 0; j < 22; j++) {
    c.rotate(Math.PI / 11)
    c.beginPath()
    c.ellipse(
      0,
      118,
      10 + 17 * t,
      104 - 52 * t,
      Math.sin(t * Math.PI) * 0.85,
      0,
      Math.PI * 2,
    )
    c.fillStyle = j % 2 ? '#bdff78' : '#f4f8ff'
    c.fill()
  }
  c.restore()
}
export default function Studies() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      context = canvas.getContext('2d')!
    const section = canvas.closest('section')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let last = -1,
      active = false
    function step() {
      if (!active) return

      const rect = section.getBoundingClientRect()
      const p = reduce.matches
        ? 0.35
        : Math.min(
            1,
            Math.max(0, (innerHeight - rect.top) / (innerHeight + rect.height)),
          )
      const index = Math.round(p * 47)
      if (index === last) return
      last = index
      paint(context, index)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting
        step()
      },
      { rootMargin: '140px' },
    )
    io.observe(canvas)
    window.addEventListener('scroll', step, { passive: true })
    reduce.addEventListener('change', step)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', step)
      reduce.removeEventListener('change', step)
    }
  }, [])
  return (
    <canvas
      ref={ref}
      width={512}
      height={512}
      aria-label="A rotating radial study changing from petals to a ring"
      role="img"
    />
  )
}
