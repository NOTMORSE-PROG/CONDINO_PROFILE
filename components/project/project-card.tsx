import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ReviewWorkflow } from "@/components/project/review-workflow"
import type { Project } from "@/lib/data/types"

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.images[0]

  return (
    <article className="border-t border-foreground pt-4">
      <Link href={`/work/${project.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <div className="mb-3 aspect-[16/10] overflow-hidden bg-muted">
          {cover ? (
            <Image
              src={cover.src}
              alt={cover.label}
              width={480}
              height={300}
              className="h-full w-full object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
            />
          ) : project.workflow && <ReviewWorkflow steps={project.workflow} />}
        </div>
        <h2 className="flex items-baseline justify-between gap-3 text-xl font-bold leading-tight tracking-tight group-hover:text-accent">
          {project.title} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{project.type} · {project.category === "client" ? "Client" : "Personal"}</p>
      </Link>
    </article>
  )
}
