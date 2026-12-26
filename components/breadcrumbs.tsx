import Link from "next/link"
import { House, type LucideIcon } from "lucide-react"

export function Breadcrumbs({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 rounded-full bg-card px-2">
        <li>
          <Link href="/" aria-label="Home" className="grid h-12 w-11 place-items-center rounded-full text-muted hover:text-ink">
            <House aria-hidden className="h-5 w-5" />
          </Link>
        </li>
        <li aria-hidden className="text-muted">/</li>
        <li aria-current="page" className="flex items-center gap-2 px-3 text-sm font-semibold">
          <Icon aria-hidden className="h-5 w-5 text-muted" />
          {label}
        </li>
      </ol>
    </nav>
  )
}
