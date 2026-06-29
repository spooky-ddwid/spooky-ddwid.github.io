import projectImages from 'virtual:project-images'
import type { Project } from '../types/project'

export function getProjectImages(project: Project): string[] {
  const folder = project.imageFolder ?? project.id
  return projectImages[folder] ?? []
}
