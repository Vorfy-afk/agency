'use client'

import { useEffect, useRef, useState } from 'react'
import { whenVisible } from './when-visible'

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })

export function RisingAmount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  const shownRef = useRef(value)
  const targetRef = useRef(value)
  const startedRef = useRef(false)
  const reduceRef = useRef(false)
  const frameRef = useRef(0)
  const intervalRef = useRef(0)
  const timeoutRef = useRef(0)

  const paint = (next: number) => {
    shownRef.current = next
    setShown(next)
  }

  const stopMotion = () => {
    window.cancelAnimationFrame(frameRef.current)
    window.clearInterval(intervalRef.current)
    window.clearTimeout(timeoutRef.current)
  }

  const animateTo = (target: number) => {
    targetRef.current = target
    if (reduceRef.current) {
      stopMotion()
      paint(target)
      return
    }

    const from = shownRef.current
    const start = performance.now()
    const duration = 1600
    stopMotion()

    const step = (now: number) => {
      const goal = targetRef.current
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      paint(from + (goal - from) * eased)
      if (progress >= 1) {
        paint(goal)
        stopMotion()
      }
    }

    const loop = (now: number) => {
      step(now)
      if (Math.round(shownRef.current) !== Math.round(targetRef.current)) {
        frameRef.current = window.requestAnimationFrame(loop)
      }
    }

    frameRef.current = window.requestAnimationFrame(loop)
    intervalRef.current = window.setInterval(() => step(performance.now()), 32)
    timeoutRef.current = window.setTimeout(() => {
      paint(targetRef.current)
      stopMotion()
    }, duration + 120)
  }

  useEffect(() => {
    targetRef.current = value
    if (!startedRef.current) return
    animateTo(value)
  }, [value])

  useEffect(() => {
    const node = ref.current
    if (!node) return

    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceRef.current) {
      startedRef.current = true
      paint(targetRef.current)
      return
    }

    paint(0)
    const stopWaiting = whenVisible(node, () => {
      startedRef.current = true
      animateTo(targetRef.current)
    })

    return () => {
      stopWaiting()
      stopMotion()
    }
  }, [])

  return (
    <>
      <span ref={ref} className="text-foreground tabular-nums" aria-hidden="true">
        {tl.format(Math.round(shown))}
      </span>
      <span className="sr-only">{tl.format(Math.round(value))}</span>
    </>
  )
}
