import { getProjectImages } from '../lib/getProjectImages'
import type { Project } from '../types/project'
import { ImageGallery } from './ImageGallery'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const images = getProjectImages(project)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300 hover:border-border/80 hover:bg-elevated/30">
      <ImageGallery images={images} alt={project.title} />

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <header>
          <h3 className="text-lg font-medium leading-snug text-text-primary sm:text-xl">
            {project.title}
          </h3>
        </header>

        <p className="flex-1 text-sm leading-relaxed text-text-primary/90 sm:text-base">
          {project.description}
        </p>

        {project.links && project.links.length > 0 && (
          <footer className="flex flex-wrap gap-2 pt-1">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="inline-flex items-center rounded-md border border-border px-3.5 py-1.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent/50 hover:bg-elevated hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                {link.label}
              </a>
            ))}
          </footer>
        )}
      </div>
    </article>
  )
}
