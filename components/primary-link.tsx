import { ArrowUpRight } from "lucide-react"
import { primaryLink } from "@/data/profile"

export function PrimaryLink() {
  return (
    <a
      href={primaryLink.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 flex min-h-[72px] items-center justify-between gap-4 rounded-2xl bg-accent px-5 py-4 text-black transition-opacity hover:opacity-90"
    >
      <span>
        <span className="block text-lg font-semibold">{primaryLink.title}</span>
        <span className="block text-sm">{primaryLink.description}</span>
      </span>
      <ArrowUpRight aria-hidden className="h-6 w-6 shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
