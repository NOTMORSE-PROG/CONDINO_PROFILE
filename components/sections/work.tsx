import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ReviewWorkflow } from "@/components/project/review-workflow"
import { projects, selectedWork } from "@/lib/data/projects"
import styles from "@/app/portfolio.module.css"

export function Work() {
  return (
    <section id="work" className={styles.selectedWork} aria-label="Selected work">
      <div className={styles.stories}>
        {selectedWork.map((story) => {
          const workflow = projects.find((project) => project.slug === story.slug)?.workflow

          return (
            <article key={story.slug} className={styles.story}>
              <h2>
                <Link href={`/work/${story.slug}`} className={styles.storyLink}>
                  {story.title} <ArrowUpRight aria-hidden="true" />
                </Link>
              </h2>
              {workflow && <ReviewWorkflow steps={workflow} />}
              {story.screenshot && (
                <figure
                  className={styles.routePreview}
                  style={{ "--route-map": `url(${story.screenshot})` } as CSSProperties}
                >
                  <Image
                    src={story.screenshot}
                    alt="SafeTransit route planner showing a walking route through Metro Manila."
                    width={381}
                    height={842}
                    sizes="(max-width: 640px) 42vw, 220px"
                  />
                </figure>
              )}
              <div className={styles.storyMeta}>
                <p>{story.summary}</p>
                <span className={styles.label}>{story.label}</span>
              </div>
            </article>
          )
        })}
      </div>
      <div className={styles.archiveBar}>
        <span>More projects</span>
        <Link href="/work/streampay">StreamPay <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <Link href="/work">View all work <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
