'use client'

import { useEffect, useRef } from 'react'
import { geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import atlas from 'world-atlas/land-110m.json'
import styles from './Hero.module.css'

const topology = atlas as unknown as Topology<{ land: GeometryCollection }>
const land = feature(topology, topology.objects.land)

export default function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const projection = geoOrthographic().translate([80, 80]).scale(76).precision(0.5)
    const render = geoPath(projection, context)
    context.fillStyle = context.strokeStyle = getComputedStyle(element).color
    context.lineWidth = 4

    function paint(angle: number) {
      if (!context) return
      projection.rotate([-113 + angle, -5])
      context.clearRect(0, 0, 160, 160)
      context.beginPath()
      render(land)
      context.fill()
      context.beginPath()
      context.arc(80, 80, 76, 0, 2 * Math.PI)
      context.stroke()
    }

    paint(0)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = false
    let previous = 0
    let angle = 0

    function draw(time: number) {
      if (previous) angle = (angle + (time - previous) * 360 / 18000) % 360
      previous = time
      paint(angle)
      frame = requestAnimationFrame(draw)
    }

    function sync() {
      cancelAnimationFrame(frame)
      previous = 0
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(element)
    reduced.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvas} width={160} height={160} className={styles.globe} aria-hidden="true" />
}

