import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.9 },
          delay: 0.15,
        })

        tl.from('[data-hero-line]', {
          yPercent: 115,
          duration: 1,
          stagger: 0.14,
        })
          .from('[data-hero-sub]', { autoAlpha: 0, y: 24 }, '-=0.55')
          .from('[data-hero-cta]', { autoAlpha: 0, y: 24 }, '-=0.7')
          .from('[data-hero-cue]', { autoAlpha: 0, duration: 0.8 }, '-=0.4')
      })

      // Desktop: hero jest przypięty, pierwsza scena projektu nasuwa się na niego —
      // w tym czasie hero delikatnie się oddala i przygasa.
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const cover = gsap.timeline({
            scrollTrigger: {
              start: 0,
              end: () => window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })

          cover
            .to(sectionRef.current, { scale: 0.94, ease: 'none' }, 0)
            .to('[data-hero-overlay]', { opacity: 0.65, ease: 'none' }, 0)
            .to('[data-hero-cue]', { opacity: 0, ease: 'none', duration: 0.3 }, 0)
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh items-center overflow-hidden lg:sticky lg:top-0 lg:h-svh"
    >
      <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-10">
        <h1
          id="hero-heading"
          className="font-display text-[clamp(2.6rem,9vw,7.5rem)] font-semibold leading-[1.02] tracking-tight text-text-primary"
        >
          <span className="block overflow-hidden pb-1">
            <span data-hero-line className="block">
              Projekty, które
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              data-hero-line
              className="block bg-gradient-to-r from-text-primary via-accent to-accent bg-clip-text text-transparent"
            >
              budują wartość
            </span>
          </span>
        </h1>

        <p
          data-hero-sub
          className="mt-6 max-w-xl text-base leading-relaxed text-text-body sm:mt-8 sm:text-lg"
        >
          Tworzę aplikacje webowe, narzędzia i systemy AI. Przewiń, żeby
          zobaczyć każdy projekt z bliska.
        </p>

        <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-all duration-300 hover:bg-accent/85 hover:shadow-[0_0_28px_rgba(57,255,20,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Zobacz projekty
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-text-primary transition-colors duration-300 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Kontakt
          </a>
        </div>
      </div>

      <div
        data-hero-cue
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-secondary sm:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
          Scroll
        </span>
        <span className="block h-8 w-px bg-gradient-to-b from-accent/80 to-transparent animate-[scrollCue_1.8s_ease-in-out_infinite]" />
      </div>

      <div
        data-hero-overlay
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-background opacity-0"
      />
    </section>
  )
}
