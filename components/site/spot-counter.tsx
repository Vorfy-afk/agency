'use client'

import { useEffect, useLayoutEffect, useState } from 'react'

const FROM = 6
const TO = 2

export function SpotCounter() {
  const [value, setValue] = useState(TO)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setValue(FROM)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let current = FROM
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        current -= 1
        setValue(current)
        if (current <= TO) window.clearInterval(timer)
      }, 320)
    }, 700)

    return () => {
      window.clearTimeout(start)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <>
      <span className="inline-block min-w-[0.7em] text-center font-medium text-gold tabular-nums" aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{TO}</span>
    </>
  )
}
