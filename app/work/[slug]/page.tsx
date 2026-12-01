import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Contact } from "@/components/sections/contact"
import { ImageSlideshow } from "@/components/image-slideshow"
import { ProjectLinks } from "@/components/project/project-links"
import { ReviewWorkflow } from "@/components/project/review-workflow"
import { flagship, projects } from "@/lib/data/projects"
import styles from "../../portfolio.module.css"

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(({ slug }) => slug === params.slug)
  if (!project) return {}

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/work/${project.slug}`,
      images: project.images[0] ? [project.images[0].src] : undefined,
    },
  }
}

export default function ProjectPage({ params }: Props) {
  const project = projects.find(({ slug }) => slug === params.slug)
  if (!project) notFound()

  const study = project.caseStudy
  const sections = study
    ? [
        { label: "The challenge", text: study.challenge },
        { label: "What I built", text: study.contribution },
        { label: "Design decision", text: study.decision },
        { label: "Result", text: study.result },
      ]
    : []

  return (
    <>
      <div className={styles.frame}>
        <SiteHeader />
        <main className="mx-auto max-w-5xl pb-16 pt-7 sm:pb-24 sm:pt-10">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
            <ArrowLeft size={14} aria-hidden="true" /> All work
          </Link>
          <p className={`mt-7 text-accent ${styles.label}`}>{project.type}</p>
          <h1 className={`max-w-4xl ${styles.sectionTitle}`}>{project.slug === flagship.slug ? flagship.title : project.title}</h1>
          {project.slug === flagship.slug && <p className="mt-2 text-lg font-semibold">{project.title}</p>}
          <p className="mb-5 mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
          <ProjectLinks project={project} />

          <div className="my-8 sm:my-10">
            {project.images.length > 0 && <ImageSlideshow images={project.images} alt={project.title} priority />}
            {project.workflow && <ReviewWorkflow steps={project.workflow} />}
          </div>

          {sections.length > 0 && (
            <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
              {sections.map(({ label, text }) => (
                <section key={label} className="border-t border-foreground pt-3">
                  <h2 className="text-xl font-bold tracking-tight">{label}</h2>
                  <p className="mt-2 max-w-prose text-muted-foreground">{text}</p>
                </section>
              ))}
            </div>
          )}

          <div className="mt-9 grid gap-7 border-t border-foreground pt-4 sm:grid-cols-[1.65fr_1fr]">
            <section>
              <h2 className="text-xl font-bold tracking-tight">Features</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold tracking-tight">Technology</h2>
              <p className="mt-2 text-muted-foreground">{project.tech.join(" · ")}</p>
            </section>
          </div>
        </main>
      </div>
      <Contact />
    </>
  )
}
