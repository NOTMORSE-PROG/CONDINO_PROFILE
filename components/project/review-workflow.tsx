import { ArrowDown, CornerDownRight } from "lucide-react"
import styles from "@/app/portfolio.module.css"

export function ReviewWorkflow({ steps }: { steps: string[] }) {
  return (
    <figure className={styles.reviewWorkflow}>
      <figcaption className={styles.label}>Review workflow</figcaption>
      <ol>
        {steps.map((step, index) => (
          <li key={step}>
            {step}
            {index === steps.length - 1 ? <CornerDownRight aria-hidden="true" /> : <ArrowDown aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </figure>
  )
}
