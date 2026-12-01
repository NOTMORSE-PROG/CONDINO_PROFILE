import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { BackLink } from "@/components/project/back-link"
import { ProjectArchive } from "@/components/project/project-archive"
import { Contact } from "@/components/sections/contact"
import { projects } from "@/lib/data/projects"
import styles from "../portfolio.module.css"

export const metadata: Metadata = {
  title: "All work",
  description: "Browse client and personal web, mobile, and AI projects by Mark Andrei Condino.",
  alternates: { canonical: "/work" },
}

const archive = [...projects.filter((project) => project.featured), ...projects.filter((project) => !project.featured)]

export default function WorkPage() {
  return (
    <>
      <div className={styles.frame}>
        <SiteHeader />
        <main className="pb-16 pt-8 sm:pb-24 sm:pt-12">
          <div className="mb-3"><BackLink href="/#work" label="Back to portfolio" /></div>
          <h1 className={styles.sectionTitle}>All work.</h1>
          <p className="mb-6 mt-4 text-muted-foreground">Client and personal projects across web, mobile, and AI.</p>
          <ProjectArchive projects={archive} />
        </main>
      </div>
      <Contact />
    </>
  )
}
