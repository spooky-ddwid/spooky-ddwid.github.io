import { useEffect, useRef, type CSSProperties } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const position = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const frame = useRef<number>(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) return

    const onMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY }
    }

    const animate = () => {
      position.current.x += (target.current.x - position.current.x) * 0.08
      position.current.y += (target.current.y - position.current.y) * 0.08

      if (glowRef.current) {
        glowRef.current.style.setProperty(
          '--cursor-x',
          `${position.current.x}px`,
        )
        glowRef.current.style.setProperty(
          '--cursor-y',
          `${position.current.y}px`,
        )
      }

      frame.current = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    frame.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={
        {
          '--cursor-x': '50vw',
          '--cursor-y': '50vh',
        } as CSSProperties
      }
    >
      <div
        className="absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{
          left: 'var(--cursor-x)',
          top: 'var(--cursor-y)',
          background:
            'radial-gradient(circle, rgba(57,255,20,0.14) 0%, rgba(57,255,20,0.04) 35%, transparent 70%)',
        }}
      />
    </div>
  )
}
