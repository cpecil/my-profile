import { ArrowUpRight, ChevronDown } from "lucide-react"

import type { LinkEntry, PageLink } from "@/data/profile"

export function LinkRow({ link }: { link: PageLink }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link flex min-h-[68px] items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-white/5 focus-visible:-outline-offset-2"
    >
      <span>
        <span className="block font-semibold">{link.title}</span>
        <span className="block text-sm text-muted">{link.description}</span>
      </span>
      <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-muted group-hover/link:text-accent" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

// Uses the native <details> element, so it works with a keyboard and without JavaScript.
function Group({ title, description, pages }: { title: string; description: string; pages: PageLink[] }) {
  return (
    <details className="group">
      <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 hover:bg-white/5 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-semibold">{title}</span>
          <span className="block text-sm text-muted">{description}</span>
        </span>
        <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <ul className="divide-y divide-line border-t border-line bg-black/40 pl-3">
        {pages.map((page) => (
          <li key={page.url}>
            <LinkRow link={page} />
          </li>
        ))}
      </ul>
    </details>
  )
}

export function FeaturedLink({ link }: { link: PageLink }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 flex min-h-[80px] items-center justify-between gap-4 rounded-2xl bg-accent px-5 py-4 text-black hover:opacity-90"
    >
      <span>
        <span className="block text-lg font-extrabold">{link.title}</span>
        <span className="block text-sm">{link.description}</span>
      </span>
      <ArrowUpRight aria-hidden className="h-6 w-6 shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function LinkList({ links }: { links: LinkEntry[] }) {
  return (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link.title} className="overflow-hidden rounded-2xl border border-line bg-surface">
          {"pages" in link ? <Group {...link} /> : <LinkRow link={link} />}
        </li>
      ))}
    </ul>
  )
}