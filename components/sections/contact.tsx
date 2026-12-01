import { ArrowUpRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile, socials } from "@/lib/data/profile"
import styles from "@/app/portfolio.module.css"

export function Contact() {
  return (
    <footer id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.frame}>
        <div className={styles.contactRow}>
          <h2 id="contact-title" className={styles.sectionTitle}>Get in touch.</h2>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.footerLinks}>
          <p className={styles.label}>{profile.name}</p>
          <nav aria-label="Social links and résumé">
            {socials.map(({ name, url }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
              Résumé <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </footer>
  )
}
