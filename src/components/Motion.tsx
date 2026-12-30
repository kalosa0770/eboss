'use client'

import { animate, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useMotionPreference } from './motionPreference'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useMotionPreference()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

export function Counter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true, amount: .6 })
  const reduced = useMotionPreference()
  const [display, setDisplay] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    if (!visible || started.current) return
    if (reduced) return
    const animation = animate(0, value, { duration: 1.25, ease: 'easeOut', onUpdate: (latest) => setDisplay(latest) })
    started.current = true
    return () => animation.stop()
  }, [visible, reduced, value])

  return <strong ref={ref} aria-label={`${value.toFixed(decimals)}${suffix}`}><span aria-hidden="true">{visible && !reduced ? display.toFixed(decimals) : value.toFixed(decimals)}<i>{suffix}</i></span></strong>
}
