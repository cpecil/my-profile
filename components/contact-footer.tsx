import { Github, Mail, Youtube } from "lucide-react"
import { profile, socials } from "@/data/profile"

const icons = { YouTube: Youtube, GitHub: Github }

export function ContactFooter() {
  return (
    <footer className="mt-10">
      <ul className="flex gap-3">
        {socials.map(({ label, url }) => {
          const Icon = icons[label]
          return (
            <li key={label}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm hover:border-accent"
              >
                <Icon aria-hidden className="h-5 w-5" />
                {label}
              </a>
            </li>
          )
        })}
      </ul>

      <a
        href={`mailto:${profile.email}`}
        className="mt-3 flex h-14 items-center justify-center gap-2 rounded-2xl border border-accent font-semibold text-accent hover:bg-white/5"
      >
        <Mail aria-hidden className="h-5 w-5" />
        Email me
      </a>
      <p className="mt-3 text-center text-sm text-muted">
        Or write to{" "}
        <a href={`mailto:${profile.secondaryEmail}`} className="underline underline-offset-4 hover:text-ink">
          {profile.secondaryEmail}
        </a>
      </p>

      <p className="mt-10 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
