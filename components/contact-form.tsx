"use client"

import { useActionState } from "react"
import { sendContact, type ContactState } from "@/app/actions/contact"

const initial: ContactState = { status: "idle", text: "" }
const field = "mt-1 w-full rounded-xl border border-zinc-600 bg-black px-4 py-3 text-base text-ink focus:border-accent"

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial)

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-4 rounded-2xl border border-line bg-surface p-5">
      <h1 id="contact-title" className="text-xl font-bold">Send me a message</h1>
      <p className="mt-1 text-sm text-muted">
        Fill in all three fields and tick the box. Say who you are and what you need. A confirmation will be sent to your email.
      </p>

      <form action={action} className="mt-4 space-y-4">
        <label className="block text-sm font-semibold">
          Name
          <input name="name" required minLength={2} maxLength={60} autoComplete="name" defaultValue={state.values?.name} className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" defaultValue={state.values?.email} className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Message
          <span className="ml-1 font-normal text-muted">(10 to 2,000 characters)</span>
          <textarea name="message" required minLength={10} maxLength={2000} rows={5} defaultValue={state.values?.message} className={field} />
        </label>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input name="consent" type="checkbox" required defaultChecked={state.values?.consent} className="mt-0.5 h-5 w-5 shrink-0 accent-accent" />
          <span>
            I agree that my name, email and message may be used to reply to me, as described in the{" "}
            <a href="/privacy" target="_blank" className="text-accent underline">Privacy Policy</a>.
          </span>
        </label>
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={pending} className="h-12 w-full rounded-full bg-accent font-bold text-black hover:opacity-90 disabled:opacity-60">
          {pending ? "Sending..." : "Send message"}
        </button>
        <p role="status" className={`min-h-5 text-sm ${state.status === "error" ? "text-red-400" : "text-green-400"}`}>
          {state.text}
        </p>
      </form>
    </section>
  )
}
