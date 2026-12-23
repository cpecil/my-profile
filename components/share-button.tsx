"use client"

import { useState } from "react"
import { Check, Share2 } from "lucide-react"

export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState("")

  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setStatus("Link copied")
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return
      setStatus("Copy the address bar")
    }
    setTimeout(() => setStatus(""), 2500)
  }

  return (
    <div className="flex items-center gap-3">
      <span role="status" className="text-sm text-muted">{status}</span>
      <button
        type="button"
        onClick={share}
        aria-label="Share this page"
        className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface hover:border-accent"
      >
        {status === "Link copied" ? <Check aria-hidden className="h-5 w-5" /> : <Share2 aria-hidden className="h-5 w-5" />}
      </button>
    </div>
  )
}
