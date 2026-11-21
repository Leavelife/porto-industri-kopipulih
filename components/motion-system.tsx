'use client'

import { animate, MotionConfig, motion, stagger, useInView, useMotionValue, useReducedMotion, useTransform, type Variants } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'

const easeOut = [0.22, 1, 0.36, 1] as const

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: easeOut } },
}

export const staggerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delayChildren: stagger(0.07) } },
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: easeOut } },
}

export const heroContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.055) } },
}

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 13 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: easeOut }}>{children}</MotionConfig>
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const shouldReduceMotion = useReducedMotion()
  return <motion.div className={className} variants={revealVariants} initial={shouldReduceMotion ? 'visible' : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.14 }} transition={{ duration: shouldReduceMotion ? 0 : 0.48, delay: shouldReduceMotion ? 0 : delay, ease: easeOut }}>{children}</motion.div>
}

export function StaggerGroup({ children, className }: { children: ReactNode; className?: string }) {
  const shouldReduceMotion = useReducedMotion()
  return <motion.div className={className} variants={staggerVariants} initial={shouldReduceMotion ? 'visible' : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.12 }} transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}>{children}</motion.div>
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={staggerItemVariants}>{children}</motion.div>
}

export function AnimatedNumber({ value }: { value: string }) {
  const numericValue = Number(value.replace(/[\D]/g, ''))
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })
  const shouldReduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const display = useTransform(count, latest => Math.round(latest).toLocaleString('id-ID'))

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, numericValue, { duration: shouldReduceMotion ? 0 : 1.05, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, isInView, numericValue, shouldReduceMotion])

  return <motion.span ref={ref} aria-label={value}>{display}</motion.span>
}
