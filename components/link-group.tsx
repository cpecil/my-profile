import { ArrowUpRight } from "lucide-react"

type LinkItem = { title: string; description: string; url: string }

export function LinkGroup({ heading, links }: { heading: string; links: LinkItem[] }) {
  return (
    <section className="mt-9">
      <h2 className="mb-3 text-sm font-semibold text-muted">{heading}</h2>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[68px] items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-white/5 focus-visible:-outline-offset-2"
            >
              <span>
                <span className="block font-medium">{link.title}</span>
                <span className="block text-sm text-muted">{link.description}</span>
              </span>
              <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-muted group-hover:text-accent" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
