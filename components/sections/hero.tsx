import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ProjectOverview } from "@/components/project/project-overview"
import { profile } from "@/lib/data/profile"
import { flagship } from "@/lib/data/projects"
import styles from "@/app/portfolio.module.css"

export function Hero() {
  return (
    <section aria-labelledby="portfolio-name">
      <h1 id="portfolio-name" className={styles.wordmark}>
        {profile.firstName}{" "}<span>{profile.lastName}</span>
      </h1>
      <div className={styles.heroMeta}>
        <p>{profile.focus}</p>
        <p>{profile.location}</p>
      </div>

      <article id={`project-${flagship.slug}`} className={styles.flagship} aria-labelledby="flagship-title">
        <div className={styles.flagshipPanel}>
          <div className={styles.flagshipCaption}>
            <div>
              <h2 id="flagship-title">{flagship.title}</h2>
              <p>{flagship.summary}</p>
            </div>
            <Link href={`/work/${flagship.slug}?from=portfolio`} className={styles.flagshipLink}>
              View case study <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.flagshipMedia}>
            <Image src={flagship.backdrop} alt="" fill sizes="(max-width: 640px) 100vw, 80vw" priority className="object-cover" />
            <figure className={styles.flagshipScreen}>
              <Image
                src={flagship.screenshot}
                alt="PAEC analysis mode showing an air traffic transcript with original wording and suggested corrections."
                width={1905}
                height={989}
                sizes="(max-width: 640px) 82vw, 57vw"
                priority
              />
              <figcaption className={styles.transcriptNote}>{flagship.annotation}</figcaption>
            </figure>
          </div>
        </div>
        <ProjectOverview overview={flagship.overview} className={styles.flagshipOverview} />
      </article>
    </section>
  )
}
