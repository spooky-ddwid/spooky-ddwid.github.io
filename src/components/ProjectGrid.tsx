import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectGrid() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full pb-4 sm:pb-8"
    >
      <h2
        id="projects-heading"
        className="mb-8 text-sm font-medium uppercase tracking-widest text-text-tertiary sm:mb-10"
      >
        Projekty
      </h2>

      <ul className="grid list-none grid-cols-1 gap-6 p-0 m-0 sm:gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
