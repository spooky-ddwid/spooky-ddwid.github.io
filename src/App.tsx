import { CursorGlow } from './components/CursorGlow'
import { Hero } from './components/Hero'
import { ProjectGrid } from './components/ProjectGrid'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'

export default function App() {
  return (
    <>
      <CursorGlow />
      <div className="relative z-10 flex min-h-svh flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
          <Hero />
          <ProjectGrid />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
