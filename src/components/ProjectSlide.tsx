import { getProjectImages } from '../lib/getProjectImages'
import type { Project } from '../types/project'
import { ImageGallery } from './ImageGallery'

type ProjectSlideProps = {
  project: Project
  index: number
  total: number
}

export function ProjectSlide({ project, index, total }: ProjectSlideProps) {
  const images = getProjectImages(project)
  const number = String(index + 1).padStart(2, '0')
  const reversed = index % 2 === 1

  return (
    <article
      data-slide
      aria-label={project.title}
      className="lg:absolute lg:inset-0 lg:will-change-transform"
    >
      {/* lg:pt-16 kompensuje wysokość menu — karta centruje się w przestrzeni pod nim */}
      <div className="flex min-h-svh items-center px-3 py-16 sm:px-5 lg:h-full lg:px-8 lg:py-0 lg:pt-16">
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-col justify-center overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-[0_24px_90px_rgba(0,0,0,0.45)] backdrop-blur-sm lg:h-[min(calc(100svh-13rem),42rem)]">
          {/* Delikatna poświata w tle karty */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              reversed
                ? 'bg-[radial-gradient(ellipse_60%_55%_at_85%_15%,rgba(57,255,20,0.08),transparent_60%)]'
                : 'bg-[radial-gradient(ellipse_60%_55%_at_15%_15%,rgba(57,255,20,0.08),transparent_60%)]'
            }`}
          />

          {/* Widmowy numer projektu w tle */}
          <span
            data-slide-number
            aria-hidden="true"
            className={`text-ghost pointer-events-none absolute -top-6 select-none font-display text-[clamp(7rem,22vw,19rem)] font-bold leading-none sm:-top-10 ${
              reversed ? 'left-3 sm:left-6' : 'right-3 sm:right-6'
            }`}
          >
            {number}
          </span>

          <div className="relative grid gap-8 p-6 pt-20 sm:p-10 sm:pt-24 lg:h-full lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10 lg:pt-10">
            <div
              className={`flex flex-col gap-5 lg:col-span-5 lg:gap-6 ${
                reversed ? 'lg:order-2' : ''
              }`}
            >
              <p
                data-slide-reveal
                className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-text-tertiary"
              >
                <span className="text-accent">{number}</span>
                <span className="h-px w-8 bg-border" aria-hidden="true" />
                Projekt {index + 1} z {total}
              </p>

              <h3
                data-slide-reveal
                className="font-display text-[clamp(1.7rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-tight text-text-primary"
              >
                {project.title}
              </h3>

              <p
                data-slide-reveal
                className="text-sm leading-relaxed text-text-body sm:text-base xl:text-[1.0625rem]"
              >
                {project.description}
              </p>

              {project.links && project.links.length > 0 && (
                <div data-slide-reveal className="flex flex-wrap gap-3 pt-1">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      {...(link.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                    >
                      {link.label}
                      {link.external && (
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        >
                          ↗
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div
              data-slide-media
              className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}
            >
              <ImageGallery images={images} alt={project.title} />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
