'use client'

import { Fragment, useEffect } from 'react'
import { useAnimate, useReducedMotion, stagger, inView } from 'framer-motion'
import {
  Parallax,
  ParallaxProvider,
  useParallaxController,
} from 'react-scroll-parallax'

export function Words({
  text,
  fast = false,
  className = '',
}: {
  text: string
  fast?: boolean
  className?: string
}) {
  const [scope, animate] = useAnimate<HTMLParagraphElement>()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const p = scope.current!
    if (p.getBoundingClientRect().bottom < 0) return
    if (p.closest('.split')) return
    const words = p.querySelectorAll('span')
    const play = () => {
      animate(
        words,
        {
          opacity: [0, 1],
          filter: ['blur(4px)', 'blur(0px)'],
          y: [fast ? 4 : 9, 0],
        },
        {
          ease: 'easeOut',
          duration: fast ? 0.23 : 0.5,
          delay: stagger(fast ? 0.018 : 0.058, {
            startDelay: fast ? 0.13 : className === 'role' ? 0.42 : 0,
          }),
        },
      )
    }
    // Keep the server-rendered text readable before hydration.
    if (fast || className === 'role') {
      play()
      return
    }
    return inView(
      p,
      () => {
        play()
      },
      { margin: '0px 0px -4% 0px' },
    )
  }, [animate, scope, reduced, fast, className, text])
  return (
    <p ref={scope} className={'words ' + className}>
      {text.split(' ').map((token, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : ''}
          <span data-tone={token[0]}>{token.replace(/^[~^*]/, '')}</span>
        </Fragment>
      ))}
    </p>
  )
}

function ObserveLayout() {
  const controller = useParallaxController()
  useEffect(() => {
    const observer = new ResizeObserver(() => controller?.update())
    observer.observe(document.body)
    return () => observer.disconnect()
  }, [controller])
  return null
}

export function Layers({ children }: { children: React.ReactNode }) {
  return (
    <ParallaxProvider>
      <ObserveLayout />
      {children}
    </ParallaxProvider>
  )
}

export function Layer({
  children,
  by = 5,
  className = '',
}: {
  children: React.ReactNode
  by?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return (
    <Parallax className={className} translateY={[-by, by]} disabled={!!reduced}>
      {children}
    </Parallax>
  )
}
