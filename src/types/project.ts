export type ProjectLink = {
  label: string
  href: string
  external?: boolean
}

export type Project = {
  id: string
  title: string
  description: string
  imageFolder?: string
  links?: ProjectLink[]
}
