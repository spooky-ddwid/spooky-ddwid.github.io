export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="bottom"
      className="mt-16 border-t border-border/60 bg-surface/40 sm:mt-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:flex-row sm:justify-between sm:px-6 sm:py-12 sm:text-left lg:px-8">
        <p className="text-sm text-text-secondary">
          © {year} Dawid — Project Showcase
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
          <a
            href="https://github.com/spooky-ddwid"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            GitHub
          </a>
          <a
            href="#top"
            className="text-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
