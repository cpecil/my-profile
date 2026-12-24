"use server"

import { headers } from "next/headers"
import { profile } from "@/data/profile"
import { confirmationEmail, notificationEmail } from "@/emails/templates"
import { siteUrl } from "@/data/site"

export type ContactState = {
  status: "idle" | "success" | "error"
  text: string
  values?: { name: string; email: string; message: string; consent: boolean }
}

// Best-effort limit: each server instance keeps its own count and forgets it on restart.
const attempts = new Map<string, number[]>()

function tooMany(key: string) {
  const now = Date.now()
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < 10 * 60_000)
  recent.push(now)
  attempts.set(key, recent)
  if (attempts.size > 1000) attempts.clear()
  return recent.length > 3
}

async function send(payload: Record<string, unknown>) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`)
}

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (key: string) => String(form.get(key) ?? "").trim()
  const values = {
    name: read("name").replace(/\s+/g, " "),
    email: read("email").toLowerCase(),
    message: read("message").replace(/\r\n/g, "\n"),
    consent: read("consent") === "on",
  }
  const fail = (text: string): ContactState => ({ status: "error", text, values })
  const thanks: ContactState = { status: "success", text: "Message sent. Thanks, I'll get back to you." }

  // Hidden field that people never see. Bots tend to fill it in.
  if (read("company")) return thanks

  const { name, email, message } = values
  if (!values.consent) return fail("Tick the box to agree before sending.")
  // No links in names: the name is shown in the email sent to the address typed here.
  if (name.length < 2 || name.length > 60 || /[<>]|:\/\/|www\.|\.[a-z]{2,}(\/|$)/i.test(name))
    return fail("Enter your name (2 to 60 characters, no links).")
  if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email))
    return fail("Enter a valid email address, like name@example.com.")
  if (message.length < 10 || message.length > 2000)
    return fail("Write a message between 10 and 2,000 characters.")

  const from = process.env.CONTACT_FROM
  if (!process.env.RESEND_API_KEY || !from) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_FROM")
    return fail(`The form isn't available yet. Please email ${profile.email}.`)
  }
  const to = process.env.CONTACT_TO || profile.email

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "unknown"
  if (tooMany(`ip:${ip}`) || tooMany(`email:${email}`))
    return fail("Too many messages. Please try again in 10 minutes.")

  const data = {
    ...values,
    sentAt:
      new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date()) + " IST",
  }

  try {
    await send({ from, to, reply_to: email, ...notificationEmail(data) })
  } catch (error) {
    console.error(error)
    return fail(`Your message wasn't sent. Try again, or email ${profile.email}.`)
  }

  // Your copy has arrived, so a failed confirmation should not show an error.
  try {
    await send({ from, to: email, reply_to: to, ...confirmationEmail(data, siteUrl) })
  } catch (error) {
    console.error(error)
  }

  return thanks
}
