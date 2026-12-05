export type ProjectCategory = "personal" | "client"

export interface ProjectImage {
  src: string
  label: string
}

export interface ProjectOverview {
  context: string
  contribution: string
  tech: readonly string[]
  link: { label: string; url: string }
}

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  type: string
  featured?: boolean
  description: string
  images: ProjectImage[]
  tech: string[]
  features: string[]
  githubUrls: { label?: string; url: string }[]
  documentationUrl?: string
  workflow?: string[]
  caseStudy: {
    challenge: string
    contribution: string
    decision: string
    result: string
  }
}

export interface CoreSkill {
  name: string
  desc: string
}

export interface Specialization {
  name: string
  desc: string
}

export interface Social {
  name: string
  url: string
}
