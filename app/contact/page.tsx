import type { Metadata } from "next"
import Link from "next/link"
import { ContactForm } from "@/components/contact-form"
import { profile } from "@/data/profile"

export const metadata: Metadata = {
  title: `Contact | ${profile.name}`,
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-md px-5 pt-8">
      <Link href="/" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
        Back to home
      </Link>
      <ContactForm />
    </main>
  )
}
