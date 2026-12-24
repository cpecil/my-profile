import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type { ReactNode } from "react"
import { profile } from "@/data/profile"
import { siteUrl } from "@/data/site"
import { BottomBar } from "@/components/bottom-bar"
import "./globals.css"

const nunito = localFont({ src: "./fonts/nunito.woff2", weight: "200 1000", display: "swap" })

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
  viewportFit: "cover",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${nunito.className} pb-[calc(6rem+env(safe-area-inset-bottom))]`}>
        {children}
        <BottomBar title={profile.name} emails={[profile.email, profile.secondaryEmail]} />
      </body>
    </html>
  )
}
