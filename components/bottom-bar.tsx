"use client"

import { useRef, useState } from "react"
import { Check, Copy, Github, Mail, MessageSquare, Send, Share2, X, Youtube } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { socials } from "@/data/profile"

export function BottomBar({ title, emails }: { title: string; emails: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [shared, setShared] = useState("")
  const [copied, setCopied] = useState("")
  const pathname = usePathname()
  const icons = { YouTube: Youtube, GitHub: Github }

  async function share() {
    const url = window.location.origin + window.location.pathname
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShared("Link copied")
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return
      setShared("Copy the address bar")
    }
    setTimeout(() => setShared(""), 2500)
  }

  async function copy(email: string) {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(email)
    } catch {
      setCopied("")
    }
  }

  const item = "flex h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full text-xs font-semibold hover:bg-white/10"

  return (
    <>
      <nav
        aria-label="Quick actions"
        className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-1/2 z-10 flex w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 rounded-full border border-line bg-surface p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
      >
        <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className={`${item} aria-[current=page]:bg-accent aria-[current=page]:text-black`}>
          <MessageSquare aria-hidden className="h-5 w-5" />
          Contact
        </Link>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            setCopied("")
            dialog.current?.showModal()
          }}
          className={item}
        >
          <Mail aria-hidden className="h-5 w-5" />
          Email
        </button>
        {socials.map(({ label, url }) => {
          const Icon = icons[label]
          return (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={item}>
              <Icon aria-hidden className="h-5 w-5" />
              {label}
            </a>
          )
        })}
        <button type="button" onClick={share} className={item}>
          {shared === "Link copied" ? <Check aria-hidden className="h-5 w-5" /> : <Share2 aria-hidden className="h-5 w-5" />}
          <span role="status">{shared === "Link copied" ? "Copied" : shared ? "Failed" : "Share"}</span>
        </button>
      </nav>

      <dialog
        ref={dialog}
        aria-labelledby="email-title"
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border border-line bg-surface p-0 text-ink backdrop:bg-black/80"
      >
        <div className="p-5">
          <div className="flex items-center justify-between">
            <h2 id="email-title" className="text-lg font-bold">Email me</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
          <ul className="mt-3 space-y-2">
            {emails.map((email) => (
              <li key={email} className="flex items-center gap-2 rounded-2xl border border-line">
                <a href={`mailto:${email}`} className="flex min-h-[56px] min-w-0 flex-1 items-center break-all pl-4 text-sm text-accent">
                  {email}
                </a>
                <button type="button" onClick={() => copy(email)} aria-label={`Copy ${email}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10">
                  {copied === email ? <Check aria-hidden className="h-5 w-5" /> : <Copy aria-hidden className="h-5 w-5" />}
                </button>
                <a href={`mailto:${email}`} aria-label={`Write to ${email}`} className="mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-black hover:opacity-90">
                  <Send aria-hidden className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 min-h-5 text-sm text-muted">{copied && "Address copied"}</p>
        </div>
      </dialog>
    </>
  )
}
