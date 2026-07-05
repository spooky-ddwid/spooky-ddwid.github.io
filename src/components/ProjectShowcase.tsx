import { useRef } from 'react'
import { projects } from '../data/projects'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { getLenis } from '../lib/lenis'
import { ProjectSlide } from './ProjectSlide'

/**
 * Pełnoekranowe sceny projektów.
 * Desktop: pierwsza scena nasuwa się od dołu na hero (razem z ciemnym tłem),
 * potem sekcja zostaje przypięta, a kolejne karty przełączają się poziomo —
 * poprzednia wyjeżdża w lewo, nowa wjeżdża z prawej. Tło stoi w miejscu.
 * Mobile: sceny ułożone pionowo z prostymi odsłonięciami.
 */
export function ProjectShowcase() {
  const wrapperRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const slides = gsap.utils.toArray<HTMLElement>('[data-slide]')
          const first = slides[0]

          // Faza 1: treść pierwszej sceny składa się, gdy sekcja zakrywa hero
          gsap
            .timeline({
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
                invalidateOnRefresh: true,
              },
              defaults: { ease: 'none' },
            })
            .fromTo(
              first.querySelector('[data-slide-number]'),
              { yPercent: 60, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1 },
              0,
            )
            .fromTo(
              first.querySelectorAll('[data-slide-reveal]'),
              { y: 80, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, stagger: 0.06 },
              0.1,
            )
            .fromTo(
              first.querySelector('[data-slide-media]'),
              { y: 120, scale: 0.92, autoAlpha: 0.4 },
              { y: 0, scale: 1, autoAlpha: 1 },
              0,
            )

          // Faza 2: poziomy pokaz slajdów — kolejne karty czekają za prawą krawędzią
          gsap.set(slides.slice(1), { xPercent: 100 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
            defaults: { ease: 'none', duration: 1 },
          })

          slides.forEach((slide, index) => {
            const next = slides[index + 1]
            if (!next) return

            tl.to(slide, { xPercent: -100 }).to(next, { xPercent: 0 }, '<')
          })

          // Snap wykonywany przez Lenis: po zatrzymaniu scrolla widok
          // dociąga się do najbliższego punktu (hero, karty, kontakt).
          // ScrollTriggerowy snap walczyłby z Lenis o kontrolę nad scrollem.
          const onScrollEnd = () => {
            const lenis = getLenis()
            const wrapper = wrapperRef.current
            if (!lenis || !wrapper) return

            const viewport = window.innerHeight
            const sectionTop = wrapper.offsetTop
            const maxScroll = Math.max(
              document.documentElement.scrollHeight - viewport,
              0,
            )
            const y = window.scrollY

            if (y <= 0 || y >= maxScroll - 2) return

            const points = [
              0,
              ...slides.map((_, i) => sectionTop + i * viewport),
              maxScroll,
            ]
            const target = points.reduce((a, b) =>
              Math.abs(b - y) < Math.abs(a - y) ? b : a,
            )

            if (Math.abs(target - y) < 2) return

            lenis.scrollTo(target, { duration: 0.9 })
          }

          ScrollTrigger.addEventListener('scrollEnd', onScrollEnd)

          return () => {
            ScrollTrigger.removeEventListener('scrollEnd', onScrollEnd)
          }
        },
      )

      // Mobile / reduced motion: proste jednorazowe odsłonięcia
      mm.add(
        '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.utils.toArray<HTMLElement>('[data-slide]').forEach((slide) => {
            gsap.from(
              slide.querySelectorAll('[data-slide-reveal], [data-slide-media]'),
              {
                y: 48,
                autoAlpha: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.1,
                scrollTrigger: {
                  trigger: slide,
                  start: 'top 70%',
                  once: true,
                },
              },
            )
          })
        },
      )
    },
    { scope: wrapperRef },
  )

  return (
    <section
      id="projects"
      ref={wrapperRef}
      aria-label="Projekty"
      className="relative z-10 lg:h-[500svh]"
    >
      <div className="relative lg:sticky lg:top-0 lg:h-svh">
        {/* Miękka, rozmyta krawędź nad tłem — nasuwa się razem z sekcją na hero,
            a po przypięciu sekcji wyjeżdża nad górną krawędź ekranu */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full left-0 right-0 hidden h-44 bg-gradient-to-t from-background via-background/60 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black_25%,transparent)] lg:block"
        />

        <div className="relative bg-background lg:h-full lg:overflow-hidden">
          {projects.map((project, index) => (
            <ProjectSlide
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
