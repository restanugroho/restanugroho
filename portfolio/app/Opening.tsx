'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import styles from './Opening.module.css'

const greetings = [
  ['id', 'Halo'],
  ['en', 'Hello'],
  ['ja', 'こんにちは'],
  ['fr', 'Bonjour'],
  ['es', 'Hola'],
  ['ko', '안녕하세요'],
  ['it', 'Ciao'],
  ['ar', 'مرحبا'],
  ['de', 'Hallo'],
  ['zh', '你好'],
  ['pt', 'Olá'],
  ['hi', 'नमस्ते'],
  ['tr', 'Merhaba'],
  ['sw', 'Jambo'],
] as const

const first = 0.52
const interval = 0.21
const last = 0.42
const liftDelay = first + (greetings.length - 2) * interval + last
const liftDuration = 0.95

export function OpeningCurve({ className = styles.curve }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0 H100 C80 13.333 20 13.333 0 0 Z" />
    </svg>
  )
}

export default function Opening() {
  const [finished, setFinished] = useState(false)
  const reducedMotion = useReducedMotion()
  if (finished || reducedMotion) return null

  return (
    <motion.div
      className={styles.panel}
      aria-hidden="true"
      initial={{ y: 'calc(0% - 0vw)' }}
      animate={{ y: 'calc(-100% - 5.5vw)' }}
      transition={{ delay: liftDelay, duration: liftDuration, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setFinished(true)}
    >
      {greetings.map(([lang, word], i) => {
        const opening = i === 0
        const closing = i === greetings.length - 1
        const delay = opening ? 0 : first + (i - 1) * interval
        const duration = opening ? first : closing ? last : interval
        return (
          <motion.span
            key={lang}
            lang={lang}
            className={styles.greeting}
            initial={{ opacity: 0 }}
            animate={{ opacity: closing ? [0, 1, 1] : [0, 1, 1, 0] }}
            transition={{
              delay,
              duration,
              times: closing ? [0, 0, 1] : [0, opening ? 0.7 : 0, 1, 1],
              ease: 'easeInOut',
            }}
          >
            {word}
          </motion.span>
        )
      })}
      <OpeningCurve />
    </motion.div>
  )
}

