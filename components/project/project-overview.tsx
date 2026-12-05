import { ArrowUpRight } from "lucide-react"
import type { ProjectOverview as ProjectOverviewData } from "@/lib/data/types"
import { cn } from "@/lib/utils"
import styles from "@/app/portfolio.module.css"

export function ProjectOverview({ overview, className }: { overview: ProjectOverviewData; className?: string }) {
  return (
    <div className={cn(styles.projectOverview, className)}>
      <p className={styles.projectContext}>{overview.context}</p>
      <div className={styles.projectDetails}>
        <p>{overview.contribution}</p>
        <p className={styles.projectTech}>{overview.tech.join(", ")}</p>
      </div>
      <a href={overview.link.url} target="_blank" rel="noopener noreferrer" className={styles.projectResource}>
        {overview.link.label} <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  )
}
