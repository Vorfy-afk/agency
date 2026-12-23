'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { href: '/#maliyet', label: 'Beklemenin Bedeli' },
  { href: '/#sistem', label: 'Sistem' },
  { href: '/#protokol', label: 'Protokol' },
  { href: '/#sss', label: 'SSS' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full h-3 bg-background md:h-5" />
      <div className="mx-auto max-w-6xl">
        <nav
          className="flex h-14 items-center justify-between rounded-full border border-border bg-background/60 pl-5 pr-2 shadow-lg shadow-background/40 backdrop-blur-xl md:h-16 md:pl-7"
          aria-label="Ana menü"
        >
          <a href="/" className="flex items-baseline gap-1" aria-label="Vorfy ana sayfa">
            <span className="font-serif text-2xl tracking-tight text-foreground md:text-3xl">Vorfy</span>
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/basvuru"
            className="group hidden items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm text-gold transition-all hover:bg-gold hover:text-primary-foreground md:inline-flex"
          >
            Fırsat Haritası Al
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {open && (
          <div
            id="mobile-menu"
            className="mt-2 rounded-3xl border border-border bg-background/90 shadow-lg shadow-background/40 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="/basvuru"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-medium text-primary-foreground"
                >
                  Fırsat Haritası Al
                  <ArrowUpRight className="size-4" />
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
