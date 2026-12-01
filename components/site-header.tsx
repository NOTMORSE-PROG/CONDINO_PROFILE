import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/data/profile"
import styles from "@/app/portfolio.module.css"

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className={styles.masthead}>
      <Link href="/" className={styles.role}>
        {home ? profile.role : profile.name}
      </Link>
      <nav aria-label="Main navigation">
        <Link href={home ? "#work" : "/work"}>Work</Link>
        <Link href={home ? "#about" : "/#about"}>About</Link>
        <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
          Résumé <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
