'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { chapterMotion } from './Depth'

// Adapted from Naresh Khatri's SmoothScroll, see THIRD_PARTY.txt.
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ autoRaf: false, duration: 0.82, anchors: true })
      lenis.on('scroll', ScrollTrigger.update)
      let velocity = 0,
        offset = 0,
        direction = 1
      const loop = document.querySelector<HTMLElement>('.ticker>div')!
      let unit = 0
      const loopSize = new ResizeObserver(() => {
        unit = loop.offsetWidth / 2
      })
      loopSize.observe(loop)
      const seek = (event: Event) =>
        lenis.scrollTo((event as CustomEvent<number>).detail, {
          duration: 0.55,
        })
      window.addEventListener('gallerySeek', seek)
      const raf = (seconds: number, delta: number) => {
        lenis.raf(seconds * 1000)
        if (Math.abs(lenis.velocity) > 0.4)
          direction = Math.sign(lenis.velocity)
        velocity +=
          (Math.min(7, Math.abs(lenis.velocity) * 0.1) - velocity) * 0.09
        if (!unit) return
        offset =
          (offset +
            (direction * (0.55 + velocity) * Math.min(delta, 45)) / 16.67 +
            unit) %
          unit
        loop.style.transform = 'translate3d(' + -offset + 'px,0,0)'
      }
      gsap.ticker.add(raf)
      chapterMotion()
      gsap.utils
        .toArray<HTMLElement>('.block>small,.workHeader small')
        .forEach((el) => {
          const original = el.textContent || ''
          const chars = '01+%#*'
          const obj = { p: 0 }
          gsap.to(obj, {
            p: 1,
            duration: 0.55,
            ease: 'none',
            onUpdate() {
              el.textContent = Array.from(original, (ch, i) =>
                i < original.length * obj.p || ch === ' '
                  ? ch
                  : chars[Math.floor(Math.random() * chars.length)],
              ).join('')
            },
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })
      const resize = new ResizeObserver(() => ScrollTrigger.refresh())
      resize.observe(document.body)
      return () => {
        resize.disconnect()
        loopSize.disconnect()
        window.removeEventListener('gallerySeek', seek)
        gsap.ticker.remove(raf)
        lenis.destroy()
        loop.style.transform = ''
      }
    })
    return () => media.revert()
  }, [])
  return null
}

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    let closed = false,
      cleanup = () => {}
    import('three')
      .then((T) => {
        if (
          closed ||
          !canvas.getContext('webgl2', { alpha: true, antialias: true })
        )
          return
        const renderer = new T.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
        })
        renderer.setPixelRatio(
          Math.min(devicePixelRatio, innerWidth < 760 ? 1.35 : 1.65),
        )
        const scene = new T.Scene()
        const camera = new T.PerspectiveCamera(25, 1, 0.1, 30)
        camera.position.z = 9.5
        const geo = new T.TorusKnotGeometry(0.95, 0.375, 1344, 36, 2, 3)
        const pos = geo.attributes.position,
          normals = geo.attributes.normal
        // Flute the porcelain surface along the knot.
        for (let i = 0; i < pos.count; i++) {
          const t = (Math.floor(i / 37) * Math.PI * 2) / 1344
          const d = 0.022 * Math.cos(168 * t) + 0.03 * Math.sin(6 * t)
          pos.setXYZ(
            i,
            pos.getX(i) + d * normals.getX(i),
            pos.getY(i) + d * normals.getY(i),
            pos.getZ(i) + d * normals.getZ(i),
          )
        }
        geo.computeVertexNormals()
        const mat = new T.MeshStandardMaterial({
          color: 0xf6faff,
          roughness: 0.49,
        })
        const mesh = new T.Mesh(geo, mat)
        scene.add(mesh, new T.HemisphereLight(0xe2efff, 0x345cf5, 1.26))
        for (const [x, y, z, color, power] of [
          [-3, 5, 3, 0xffffff, 3.2],
          [3, -1, -3, 0xffffff, 4],
          [3, 0, 2, 0x779aff, 0.95],
        ]) {
          const light = new T.DirectionalLight(color, power)
          light.position.set(x, y, z)
          scene.add(light)
        }
        let x = 0,
          y = 0,
          frame = 0,
          visible = false,
          last = 0,
          spin = 0.24
        let drag = false,
          px = 0,
          py = 0,
          targetX = 0,
          targetY = 0,
          hoverX = 0,
          hoverY = 0,
          velocityX = 0,
          velocityY = 0,
          previousTime = 0
        const reduced = matchMedia('(prefers-reduced-motion: reduce)')
        function draw(time: number) {
          if (!visible || document.hidden) return
          if (!reduced.matches) frame = requestAnimationFrame(draw)
          const dt = last ? Math.min(50, time - last) : 16
          last = time
          const ease = reduced.matches ? 1 : 1 - Math.exp(-dt / 105)
          if (!drag && !reduced.matches) {
            const decay = Math.exp(-dt / 135)
            targetX += velocityX * 135 * (1 - decay)
            targetY += velocityY * 135 * (1 - decay)
            velocityX *= decay
            velocityY *= decay
          }
          x += (targetX + hoverX - x) * ease
          y += (targetY + hoverY - y) * ease
          if (!drag && !reduced.matches) spin += dt * 0.000063
          const travel = reduced.matches
            ? 0
            : Math.min(1, scrollY / innerHeight)
          mesh.rotation.set(
            0.27 + y + travel * 1.45,
            -0.28 + x + travel * 0.65,
            spin,
          )
          // Approach the opening, then pass between the loops as the hero exits.
          camera.position.set(
            0.55 * Math.sin(travel * Math.PI),
            0.24 * travel,
            9.5 - 10.2 * travel * travel,
          )
          camera.lookAt(0, 0, -2)
          renderer.render(scene, camera)
          canvas.style.opacity = '1'
        }
        function restart() {
          cancelAnimationFrame(frame)
          last = 0
          draw(performance.now())
        }
        const io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting
          restart()
        })
        io.observe(canvas)
        const ro = new ResizeObserver(() => {
          renderer.setSize(canvas.clientWidth, canvas.clientWidth, false)
          restart()
        })
        ro.observe(canvas)
        function start(e: PointerEvent) {
          if (!e.isPrimary) return
          drag = true
          previousTime = e.timeStamp
          targetX += hoverX
          targetY += hoverY
          hoverX = hoverY = velocityX = velocityY = 0
          px = e.clientX
          py = e.clientY
          canvas.setPointerCapture(e.pointerId)
        }
        function move(e: PointerEvent) {
          if (!e.isPrimary) return
          if (!drag) {
            if (e.pointerType === 'mouse' && !reduced.matches) {
              hoverX = (e.offsetX / canvas.clientWidth - 0.5) * 0.48
              hoverY = (e.offsetY / canvas.clientHeight - 0.5) * 0.36
            }
            return
          }
          const dx = (e.clientX - px) * 0.012,
            dy = (e.clientY - py) * 0.012
          const elapsed = Math.max(8, e.timeStamp - previousTime)
          previousTime = e.timeStamp
          velocityX = Math.max(-0.009, Math.min(0.009, dx / elapsed))
          velocityY = Math.max(-0.009, Math.min(0.009, dy / elapsed))
          targetX += dx
          targetY += dy
          px = e.clientX
          py = e.clientY
          if (reduced.matches) restart()
        }
        function leave() {
          hoverX = hoverY = 0
        }
        function stop(e: PointerEvent) {
          if (e.timeStamp - previousTime > 75 || reduced.matches)
            velocityX = velocityY = 0
          drag = false
        }
        function rotate(e: KeyboardEvent) {
          if (
            !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)
          )
            return
          e.preventDefault()
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
            targetX += e.key === 'ArrowLeft' ? -0.35 : 0.35
          else targetY += e.key === 'ArrowUp' ? -0.35 : 0.35
          if (reduced.matches) restart()
        }
        document.addEventListener('visibilitychange', restart)
        canvas.addEventListener('pointerleave', leave)
        canvas.addEventListener('keydown', rotate)
        canvas.addEventListener('pointerdown', start)
        canvas.addEventListener('pointermove', move)
        canvas.addEventListener('lostpointercapture', stop)
        reduced.addEventListener('change', restart)
        cleanup = () => {
          io.disconnect()
          ro.disconnect()
          cancelAnimationFrame(frame)
          document.removeEventListener('visibilitychange', restart)
          canvas.removeEventListener('pointerleave', leave)
          canvas.removeEventListener('keydown', rotate)
          canvas.removeEventListener('pointerdown', start)
          canvas.removeEventListener('pointermove', move)
          canvas.removeEventListener('lostpointercapture', stop)
          reduced.removeEventListener('change', restart)
          geo.dispose()
          mat.dispose()
          renderer.dispose()
        }
      })
      .catch(() => {
        /* Keep the static sculpture. */
      })
    return () => {
      closed = true
      cleanup()
    }
  }, [])
  return (
    <div className="object">
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label="Rotate the sculpture by dragging or using the arrow keys"
      />
    </div>
  )
}
