export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:px-8">
        <p className="font-serif text-[22vw] leading-[0.8] tracking-tighter text-gold-gradient md:text-[16vw]" aria-hidden="true">
          Vorfy
        </p>
        <div className="flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2027 Vorfy. Yapay zekâ ile avlanan markalar için.</p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <a href="mailto:support@vorfy.com.tr" className="transition-colors hover:text-foreground">
                support@vorfy.com.tr
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-foreground">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-foreground">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
