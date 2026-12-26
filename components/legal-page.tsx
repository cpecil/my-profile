import { FileText, ShieldCheck } from "lucide-react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import type { ReactNode } from "react"
import { legal } from "@/data/legal"

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-xl px-5 py-10">
      <Breadcrumbs label={title} icon={title.startsWith("Privacy") ? ShieldCheck : FileText} />
      <h1 className="mt-6 text-3xl font-extrabold">{title}</h1>
      <p className="mt-1 text-sm text-muted">Last updated: {legal.updated}</p>
      <div className="mt-6 leading-relaxed [&_a]:text-accent [&_a]:underline [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_li]:mt-1 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </main>
  )
}
