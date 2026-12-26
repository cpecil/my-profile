import type { Metadata } from "next"
import { MessageSquare } from "lucide-react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ContactForm } from "@/components/contact-form"
import { profile } from "@/data/profile"

export const metadata: Metadata = {
  title: `Contact | ${profile.name}`,
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-md px-5 pt-8">
      <Breadcrumbs label="Contact" icon={MessageSquare} />
      <ContactForm />
    </main>
  )
}
