import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex min-h-9 items-center gap-2 text-sm font-semibold hover:text-accent">
      <ArrowLeft size={14} aria-hidden="true" /> {label}
    </Link>
  )
}
