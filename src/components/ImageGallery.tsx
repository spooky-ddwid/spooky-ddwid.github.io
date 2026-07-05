import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { getLenis } from '../lib/lenis'

type ImageGalleryProps = {
  images: string[]
  alt: string
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
    </svg>
  )
}

function NavIcon({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {direction === 'prev' ? (
        <path
          fillRule="evenodd"
          d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
          clipRule="evenodd"
        />
      ) : (
        <path
          fillRule="evenodd"
          d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
          clipRule="evenodd"
        />
      )}
    </svg>
  )
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const total = images.length
  const hasMultiple = total > 1

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + total) % total)
    },
    [total],
  )

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo])
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo])
  const closeLightbox = useCallback(() => setIsLightboxOpen(false), [])
  const openLightbox = useCallback(() => setIsLightboxOpen(true), [])

  useEffect(() => {
    if (!isLightboxOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (hasMultiple && event.key === 'ArrowLeft') goPrev()
      if (hasMultiple && event.key === 'ArrowRight') goNext()
    }

    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      getLenis()?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [closeLightbox, goNext, goPrev, hasMultiple, isLightboxOpen])

  if (total === 0) return null

  const currentAlt = `${alt} — ${activeIndex + 1} z ${total}`

  return (
    <>
      <figure
        key={images.join('|')}
        className="group relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-elevated lg:aspect-[3/2]"
      >
        <button
          type="button"
          onClick={openLightbox}
          aria-label={`Powiększ: ${currentAlt}`}
          className="block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/50"
        >
          <img
            src={images[activeIndex]}
            alt={currentAlt}
            className="h-full w-full object-cover transition-opacity duration-300"
            loading="lazy"
          />
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Poprzednie zdjęcie"
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/80 text-text-secondary opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-accent/40 hover:text-text-primary group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:left-3 sm:h-9 sm:w-9"
            >
              <NavIcon direction="prev" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Następne zdjęcie"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/80 text-text-secondary opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-accent/40 hover:text-text-primary group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:right-3 sm:h-9 sm:w-9"
            >
              <NavIcon direction="next" />
            </button>

            <div
              className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5"
              role="tablist"
              aria-label="Wskaźniki galerii"
            >
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Zdjęcie ${index + 1}`}
                  onClick={() => goTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                    index === activeIndex
                      ? 'w-5 bg-accent shadow-[0_0_8px_rgba(57,255,20,0.5)]'
                      : 'w-1.5 bg-text-secondary/40 hover:bg-text-secondary/70'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </figure>

      {isLightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex animate-[fadeIn_200ms_ease-out] items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Podgląd: ${alt}`}
          >
            <button
              type="button"
              aria-label="Zamknij podgląd"
              onClick={closeLightbox}
              className="absolute inset-0 bg-background/75 backdrop-blur-md transition-opacity"
            />

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Zamknij"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/90 text-text-primary backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:right-5 sm:top-5"
            >
              <CloseIcon />
            </button>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Poprzednie zdjęcie"
                  className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-text-primary backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:left-5 sm:h-11 sm:w-11"
                >
                  <NavIcon direction="prev" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Następne zdjęcie"
                  className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-text-primary backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:right-5 sm:h-11 sm:w-11"
                >
                  <NavIcon direction="next" />
                </button>
              </>
            )}

            <img
              src={images[activeIndex]}
              alt={currentAlt}
              className="relative z-10 max-h-[min(85vh,720px)] w-auto max-w-[min(92vw,960px)] rounded-lg border border-border/60 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.55)] animate-[scaleIn_220ms_ease-out]"
            />
          </div>,
          document.body,
        )}
    </>
  )
}
