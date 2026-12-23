'use client'

import { useEffect, useRef, useState } from 'react'
import { whenVisible } from './when-visible'

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })

export function RisingAmount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  const shownRef = useRef(value)
  const startedRef = useRef(false)
  const frameRef = useRef(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      shownRef.current = value
      setShown(value)
      return
    }

    const animateTo = (target: number) => {
      const from = shownRef.current
      const start = performance.now()
      const duration = 1600

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - (1 - progress) ** 3
        const next = from + (target - from) * eased
        shownRef.current = next
        setShown(next)
        if (progress < 1) frameRef.current = requestAnimationFrame(tick)
        else {
          shownRef.current = target
          setShown(target)
        }
      }

      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(tick)
    }

    if (startedRef.current) {
      animateTo(value)
      return () => cancelAnimationFrame(frameRef.current)
    }

    shownRef.current = 0
    setShown(0)

    const stopWaiting = whenVisible(node, () => {
      startedRef.current = true
      animateTo(value)
    })

    return () => {
      stopWaiting()
      cancelAnimationFrame(frameRef.current)
    }
  }, [value])

  return (
    <>
      <span ref={ref} className="text-foreground tabular-nums" aria-hidden="true">
        {tl.format(Math.round(shown))}
      </span>
      <span className="sr-only">{tl.format(Math.round(value))}</span>
    </>
  )
}
