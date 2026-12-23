import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { profile } from "@/data/profile"
import "./globals.css"

// Set NEXT_PUBLIC_SITE_URL to your live address. Vercel's own domain is used otherwise.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description: profile.bio,
  alternates: { canonical: "/" },
  openGraph: { title: profile.name, description: profile.bio, url: "/", type: "profile" },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
