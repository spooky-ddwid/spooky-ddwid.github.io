import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const navItems = [
  { label: 'Start', href: '#top' },
  { label: 'Projekty', href: '#projects' },
  { label: 'Kontakt', href: '#contact' },
]

export function SiteHeader() {
  const progressRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 0,
          end: 'max',
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      })
    })
  })

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-10">
        <a
          href="#top"
          className="font-display text-sm font-semibold uppercase tracking-widest text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:text-base"
        >
          Portfolio
        </a>

        <nav aria-label="Nawigacja główna">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-elevated/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:px-3.5 sm:py-2 sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Pasek postępu scrolla */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent/60 via-accent to-accent shadow-[0_0_10px_rgba(57,255,20,0.6)]"
      />
    </header>
  )
}
