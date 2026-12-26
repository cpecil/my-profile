"use client"

import { useActionState, useEffect, useRef } from "react"
import { CircleAlert, CircleCheck } from "lucide-react"
import { sendContact, type ContactState } from "@/app/actions/contact"

const initial: ContactState = { status: "idle", text: "" }
const field =
  "-mx-3 mt-2 block w-[calc(100%+1.5rem)] rounded-xl bg-transparent px-3 py-2 text-base font-normal text-ink placeholder:text-muted focus-visible:outline-offset-0"
const row = "block px-5 pb-3 pt-4 text-sm font-semibold"

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial)
  const popup = useRef<HTMLDialogElement>(null)
  const failed = state.status === "error"

  // Every submit returns a new state, so the popup opens even if the message repeats.
  useEffect(() => {
    if (state.status !== "idle") popup.current?.showModal()
  }, [state])

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-6">
      <h1 id="contact-title" className="text-xl font-bold">Send me a message</h1>
      <p className="mt-1 text-sm text-muted">
        Fill in all three fields and tick the box. Say who you are and what you need. A confirmation will be sent to your email.
      </p>

      <form action={action} className="mt-4 space-y-4">
        <div className="divide-y divide-white/10 rounded-3xl bg-card">
          <label className={row}>
            Name
            <input name="name" required minLength={2} maxLength={60} autoComplete="name" placeholder="Your name" defaultValue={state.values?.name} className={field} />
          </label>
          <label className={row}>
            Email
            <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" defaultValue={state.values?.email} className={field} />
          </label>
          <label className={row}>
            Message
            <span className="ml-1 font-normal text-muted">(10 to 2,000 characters)</span>
            <textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Who you are and what you need" defaultValue={state.values?.message} className={`${field} resize-none`} />
          </label>
        </div>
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
      </form>

      <dialog
        ref={popup}
        aria-labelledby="result-title"
        aria-describedby="result-text"
        onClick={(event) => event.target === popup.current && popup.current?.close()}
        className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border border-line bg-surface p-0 text-ink backdrop:bg-black/80"
      >
        <div className="p-6 text-center">
          {failed ? (
            <CircleAlert aria-hidden className="mx-auto h-12 w-12 text-red-400" />
          ) : (
            <CircleCheck aria-hidden className="mx-auto h-12 w-12 text-green-400" />
          )}
          <h2 id="result-title" className="mt-3 text-lg font-bold">{failed ? "Please check" : "Message sent"}</h2>
          <p id="result-text" className="mt-2 break-words text-sm text-muted">{state.text}</p>
          <button type="button" onClick={() => popup.current?.close()} className="mt-5 h-12 w-full rounded-full bg-accent font-bold text-black hover:opacity-90">
            OK
          </button>
        </div>
      </dialog>
    </section>
  )
}
