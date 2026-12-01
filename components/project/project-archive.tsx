"use client"

import { useState } from "react"
import { ProjectCard } from "@/components/project/project-card"
import type { Project, ProjectCategory } from "@/lib/data/types"

const filters = [
  { label: "All", value: "all" },
  { label: "Personal", value: "personal" },
  { label: "Client", value: "client" },
] as const

export function ProjectArchive({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all")
  const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter)

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-7 flex flex-wrap gap-2">
        {filters.map(({ label, value }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className="border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} projects</p>
      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  )
}
