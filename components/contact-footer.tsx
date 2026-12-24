import Link from "next/link"
import { profile } from "@/data/profile"

export function ContactFooter() {
  const link = "flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
  return (
    <footer className="mt-10 text-sm text-muted">
      <nav aria-label="Legal" className="flex justify-center gap-6">
        <Link href="/terms" className={link}>Terms of Use</Link>
        <Link href="/privacy" className={link}>Privacy Policy</Link>
      </nav>
      <p className="mt-2 text-center">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
