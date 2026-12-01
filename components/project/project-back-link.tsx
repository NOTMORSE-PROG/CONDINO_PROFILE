"use client"

import { useSearchParams } from "next/navigation"
import { BackLink } from "@/components/project/back-link"

export function ProjectBackLink({ slug }: { slug: string }) {
  const fromPortfolio = useSearchParams().get("from") === "portfolio"

  return fromPortfolio
    ? <BackLink href={`/#project-${slug}`} label="Back to portfolio" />
    : <BackLink href="/work" label="Back to all work" />
}
