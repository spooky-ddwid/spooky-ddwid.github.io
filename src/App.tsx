import { CursorGlow } from './components/CursorGlow'
import { Hero } from './components/Hero'
import { Outro } from './components/Outro'
import { ProjectShowcase } from './components/ProjectShowcase'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SmoothScroll } from './components/SmoothScroll'

export default function App() {
  return (
    <>
      <SmoothScroll />
      <CursorGlow />
      <SiteHeader />
      <div className="relative z-10 flex min-h-svh flex-col">
        <main className="flex-1">
          <Hero />
          <ProjectShowcase />
          <Outro />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
