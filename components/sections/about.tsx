import { profile } from "@/lib/data/profile"
import styles from "@/app/portfolio.module.css"

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div>
        <p className={styles.label}>About</p>
        <h2 id="about-title" className={styles.sectionTitle}>From idea to deployment.</h2>
      </div>
      <div className={styles.bio}>
        <h3>I’m Mark, a software developer in Metro Manila.</h3>
        <p>{profile.bio[0]}</p>
        <dl className={styles.experience} aria-label="Selected experience">
          {profile.experience.map(({ organization, role }) => (
            <div key={organization}>
              <dt>{organization}</dt>
              <dd>{role}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
