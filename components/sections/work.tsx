import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { selectedWork } from "@/lib/data/projects"
import styles from "@/app/portfolio.module.css"

export function Work() {
  return (
    <section id="work" className={styles.selectedWork} aria-label="Selected work">
      <div className={styles.stories}>
        {selectedWork.map((story) => (
          <article key={story.slug} id={`project-${story.slug}`} className={styles.story}>
            <Link href={`/work/${story.slug}?from=portfolio`} aria-labelledby={`story-title-${story.slug}`} className="block">
              <h2 id={`story-title-${story.slug}`} className={styles.storyLink}>
                {story.title} <ArrowUpRight aria-hidden="true" />
              </h2>
              <figure
                className={story.presentation === "phone" ? styles.routePreview : styles.desktopPreview}
                style={story.presentation === "phone" ? { "--route-map": `url(${story.image.src})` } as CSSProperties : undefined}
              >
                <Image
                  {...story.image}
                  sizes={story.presentation === "phone" ? "(max-width: 640px) 42vw, 220px" : "(max-width: 640px) 88vw, 45vw"}
                />
              </figure>
            </Link>
            <div className={styles.storyMeta}>
              <p>{story.summary}</p>
              <span className={styles.label}>{story.label}</span>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.archiveBar}>
        <span>More projects</span>
        <Link id="project-streampay" href="/work/streampay?from=portfolio">StreamPay <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <Link href="/work">View all work <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
