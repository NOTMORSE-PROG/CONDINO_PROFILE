import Image from "next/image"
import { profile } from "@/lib/data/profile"
import styles from "@/app/portfolio.module.css"

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <h2 id="about-title" className={styles.sectionTitle}>About &amp; experience</h2>
      <div className={styles.bio}>
        <div className={styles.bioIntro}>
          <Image
            src={profile.photo}
            alt={profile.name}
            width={769}
            height={769}
            sizes="(max-width: 640px) 88px, (max-width: 1333px) 12vw, 160px"
            className={styles.portrait}
          />
          <div>
            <h3>I’m Mark, a software developer in Metro Manila.</h3>
            <p>{profile.bio[0]}</p>
          </div>
        </div>
        <dl className={styles.experience} aria-label="Selected experience">
          {profile.experience.map(({ organization, role, period, scope }) => (
            <div key={organization}>
              <dt>
                <span>{role}, {organization}</span>
                <span className={styles.experiencePeriod}>{period}</span>
              </dt>
              <dd>{scope}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
