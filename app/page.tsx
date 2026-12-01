import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { Work } from "@/components/sections/work"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import styles from "./portfolio.module.css"

export default function Page() {
  return (
    <>
      <div className={styles.frame} id="top">
        <SiteHeader home />
        <main>
          <Hero />
          <Work />
          <About />
        </main>
      </div>
      <Contact />
    </>
  )
}
