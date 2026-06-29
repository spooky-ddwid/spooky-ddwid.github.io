export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="flex flex-col items-start gap-5 pb-10 pt-6 sm:gap-6 sm:pb-14 sm:pt-10 lg:pb-16"
    >
      <h1
        id="hero-heading"
        className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl"
      >
        Projekty, które{' '}
        <span className="bg-gradient-to-r from-text-primary to-accent bg-clip-text text-transparent">
          budują wartość
        </span>
      </h1>

      <p className="whitespace-nowrap text-[clamp(0.72rem,2.6vw,1.125rem)] leading-snug text-text-primary/90">
        Wybrane realizacje — od produktów webowych po systemy AI.
      </p>
    </section>
  )
}
