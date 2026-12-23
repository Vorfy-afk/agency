'use client'

import { useEffect, useRef, useState } from 'react'
import { whenVisible } from './when-visible'

const FROM = 6
const TO = 2

export function SpotCounter() {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(TO)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    setValue(FROM)
    let current = FROM
    let hold = 0
    let timer = 0
    let finish = 0

    const stopWaiting = whenVisible(node, () => {
      hold = window.setTimeout(() => {
        timer = window.setInterval(() => {
          current -= 1
          setValue(current)
          if (current <= TO) window.clearInterval(timer)
        }, 420)
        finish = window.setTimeout(() => {
          window.clearInterval(timer)
          setValue(TO)
        }, 420 * (FROM - TO) + 240)
      }, 650)
    })

    return () => {
      stopWaiting()
      window.clearTimeout(hold)
      window.clearInterval(timer)
      window.clearTimeout(finish)
    }
  }, [])

  return (
    <>
      <span
        ref={ref}
        className="inline-block min-w-[0.7em] text-center font-medium text-gold tabular-nums"
        aria-hidden="true"
      >
        {value}
      </span>
      <span className="sr-only">{TO}</span>
    </>
  )
}
