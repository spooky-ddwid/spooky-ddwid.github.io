import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export function Outro() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-outro-reveal]', {
          y: 56,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative z-10 flex min-h-[85svh] items-center bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(57,255,20,0.1),transparent_60%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-10">
        <p
          data-outro-reveal
          className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-text-tertiary"
        >
          To już wszystkie projekty — na razie
        </p>

        <h2
          id="contact-heading"
          data-outro-reveal
          className="mx-auto max-w-4xl font-display text-[clamp(2.2rem,6.5vw,5rem)] font-semibold leading-[1.05] tracking-tight text-text-primary"
        >
          Zbudujmy razem{' '}
          <span className="bg-gradient-to-r from-text-primary via-accent to-accent bg-clip-text text-transparent">
            coś nowego
          </span>
        </h2>

        <p
          data-outro-reveal
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-body sm:text-lg"
        >
          Otwarty na nowe projekty i współpracę — od aplikacji webowych po
          systemy AI.
        </p>

        <div
          data-outro-reveal
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://github.com/spooky-ddwid"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-background transition-all duration-300 hover:bg-accent/85 hover:shadow-[0_0_28px_rgba(57,255,20,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            GitHub
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center rounded-full border border-border px-7 py-3.5 text-sm font-medium text-text-primary transition-colors duration-300 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Wróć na górę
          </a>
        </div>
      </div>
    </section>
  )
}
