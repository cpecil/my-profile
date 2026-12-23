#!/usr/bin/env bash
# Upgrades my-profile to v2 (true black theme). Run from the repo root:  bash apply.sh
set -euo pipefail

if [[ ! -f package.json || ! -f app/page.tsx || ! -f public/cpecil-img.webp ]]; then
  echo "Run this from the root of your my-profile repo. Nothing was changed." >&2
  exit 1
fi

backup="../$(basename "$PWD")-backup-$(date +%Y%m%d-%H%M%S).tar.gz"
tar --exclude=./node_modules --exclude=./.next --exclude=./.git -czf "$backup" .
echo "Backup saved to $backup"

echo "Removing old code..."
rm -rf app components hooks lib styles components.json .next
rm -f public/placeholder*
mkdir -p app components data

echo "Writing new files..."

cat > package.json <<'__FILE_END__'
{
  "name": "ecoglos-fluidprofile",
  "version": "2.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint app components data",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "lucide-react": "0.454.0",
    "next": "15.5.29",
    "react": "19.2.3",
    "react-dom": "19.2.3"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "15.5.29",
    "postcss": "^8.5.23",
    "tailwindcss": "^3.4.17",
    "typescript": "^5"
  },
  "pnpm": {
    "overrides": {
      "postcss@<8.5.23": "^8.5.23",
      "sharp@<0.35.5": "^0.35.5"
    }
  },
  "packageManager": "pnpm@9.15.9"
}
__FILE_END__

cat > next.config.mjs <<'__FILE_END__'
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
}

export default nextConfig
__FILE_END__

cat > eslint.config.mjs <<'__FILE_END__'
import { FlatCompat } from "@eslint/eslintrc"

const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

const config = compat.extends("next/core-web-vitals", "next/typescript")

export default config
__FILE_END__

cat > tailwind.config.ts <<'__FILE_END__'
import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        line: "var(--line)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
}

export default config
__FILE_END__

cat > tsconfig.json <<'__FILE_END__'
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "target": "ES6",
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
__FILE_END__

cat > postcss.config.mjs <<'__FILE_END__'
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
  },
};

export default config;
__FILE_END__

cat > .gitignore <<'__FILE_END__'
/node_modules
/.next/
/out/
/build
*.log
.env*
.vercel
*.tsbuildinfo
next-env.d.ts
__FILE_END__

cat > README.md <<'__FILE_END__'
# Ecoglos FluidProfile

A true-black link page built with Next.js 15 and Tailwind CSS.

## Run

    pnpm install
    pnpm dev

## Check before deploying

    pnpm typecheck && pnpm lint && pnpm build && pnpm audit --prod

## Edit content

All text and links are in `data/profile.ts`.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to your live address so share previews and the canonical URL are correct.
__FILE_END__

cat > data/profile.ts <<'__FILE_END__'
// Edit this file to change what the page says. No other file needs to change.

export const profile = {
  name: "Chaitanya Pandey",
  role: "Entrepreneur and developer",
  bio: "Student and self-taught developer building AI and education products at Ecoglos.",
  avatar: "/cpecil-img.webp",
  email: "chaitanya@ecoglos.co.in",
  secondaryEmail: "cs@ecoglos.co.in",
}

export const primaryLink = {
  title: "Visit Ecoglos",
  description: "The company where I work",
  url: "https://ecoglos.co.in",
}

export const linkGroups = [
  {
    heading: "Work",
    links: [
      { title: "IntroproAI", description: "Our work in AI", url: "https://introproai.ecoglos.co.in" },
    ],
  },
  {
    heading: "Writing",
    links: [
      { title: "Quiesora", description: "My thoughts on business and technology", url: "https://quiesora.ecoglos.co.in" },
      { title: "IntroproAI blog", description: "What we are building at IntroproAI", url: "https://blog.ia.ecoglos.co.in" },
    ],
  },
  {
    heading: "Learn and build",
    links: [
      { title: "Kaggle", description: "My AI and data work", url: "https://www.kaggle.com/cpecil" },
      { title: "Ecoglos Education", description: "Education videos on YouTube", url: "https://www.youtube.com/@ecogloseducation" },
    ],
  },
]

export const socials = [
  { label: "YouTube", url: "https://youtube.com/@cpecil" },
  { label: "GitHub", url: "https://github.com/cpecil" },
] as const
__FILE_END__

cat > app/globals.css <<'__FILE_END__'
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
  --bg: #000000;
  --surface: #0c0c0f;
  --line: #26262c;
  --ink: #f4f4f6;
  --muted: #a1a1ab;
  --accent: #9dbcff;
}

html,
body {
  background: var(--bg);
  color: var(--ink);
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
__FILE_END__

cat > app/layout.tsx <<'__FILE_END__'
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
__FILE_END__

cat > app/page.tsx <<'__FILE_END__'
import { ContactFooter } from "@/components/contact-footer"
import { LinkGroup } from "@/components/link-group"
import { PrimaryLink } from "@/components/primary-link"
import { ProfileHeader } from "@/components/profile-header"
import { ShareButton } from "@/components/share-button"
import { linkGroups, profile } from "@/data/profile"

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 pb-12 pt-4">
      <div className="flex justify-end">
        <ShareButton title={profile.name} />
      </div>
      <main>
        <ProfileHeader />
        <PrimaryLink />
        {linkGroups.map((group) => (
          <LinkGroup key={group.heading} {...group} />
        ))}
      </main>
      <ContactFooter />
    </div>
  )
}
__FILE_END__

cat > app/opengraph-image.tsx <<'__FILE_END__'
import { ImageResponse } from "next/og"
import { profile } from "@/data/profile"

export const alt = profile.name
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#000000",
          color: "#f4f4f6",
        }}
      >
        <div style={{ fontSize: 88 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#9dbcff" }}>{profile.role}</div>
      </div>
    ),
    size,
  )
}
__FILE_END__

cat > app/icon.svg <<'__FILE_END__'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#000"/>
  <text x="32" y="43" font-family="sans-serif" font-size="30" font-weight="700" text-anchor="middle" fill="#9dbcff">CP</text>
</svg>
__FILE_END__

cat > components/profile-header.tsx <<'__FILE_END__'
import Image from "next/image"
import { profile } from "@/data/profile"

export function ProfileHeader() {
  return (
    <header>
      <Image
        src={profile.avatar}
        alt={`Avatar of ${profile.name}`}
        width={88}
        height={88}
        priority
        className="h-[88px] w-[88px] rounded-full border border-line object-cover"
      />
      <h1 className="mt-5 text-3xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-1 text-accent">{profile.role}</p>
      <p className="mt-3 max-w-sm leading-relaxed text-muted">{profile.bio}</p>
    </header>
  )
}
__FILE_END__

cat > components/primary-link.tsx <<'__FILE_END__'
import { ArrowUpRight } from "lucide-react"
import { primaryLink } from "@/data/profile"

export function PrimaryLink() {
  return (
    <a
      href={primaryLink.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 flex min-h-[72px] items-center justify-between gap-4 rounded-2xl bg-accent px-5 py-4 text-black transition-opacity hover:opacity-90"
    >
      <span>
        <span className="block text-lg font-semibold">{primaryLink.title}</span>
        <span className="block text-sm">{primaryLink.description}</span>
      </span>
      <ArrowUpRight aria-hidden className="h-6 w-6 shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
__FILE_END__

cat > components/link-group.tsx <<'__FILE_END__'
import { ArrowUpRight } from "lucide-react"

type LinkItem = { title: string; description: string; url: string }

export function LinkGroup({ heading, links }: { heading: string; links: LinkItem[] }) {
  return (
    <section className="mt-9">
      <h2 className="mb-3 text-sm font-semibold text-muted">{heading}</h2>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[68px] items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-white/5 focus-visible:-outline-offset-2"
            >
              <span>
                <span className="block font-medium">{link.title}</span>
                <span className="block text-sm text-muted">{link.description}</span>
              </span>
              <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-muted group-hover:text-accent" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
__FILE_END__

cat > components/share-button.tsx <<'__FILE_END__'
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
__FILE_END__

cat > components/contact-footer.tsx <<'__FILE_END__'
import { Github, Mail, Youtube } from "lucide-react"
import { profile, socials } from "@/data/profile"

const icons = { YouTube: Youtube, GitHub: Github }

export function ContactFooter() {
  return (
    <footer className="mt-10">
      <ul className="flex gap-3">
        {socials.map(({ label, url }) => {
          const Icon = icons[label]
          return (
            <li key={label}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm hover:border-accent"
              >
                <Icon aria-hidden className="h-5 w-5" />
                {label}
              </a>
            </li>
          )
        })}
      </ul>

      <a
        href={`mailto:${profile.email}`}
        className="mt-3 flex h-14 items-center justify-center gap-2 rounded-2xl border border-accent font-semibold text-accent hover:bg-white/5"
      >
        <Mail aria-hidden className="h-5 w-5" />
        Email me
      </a>
      <p className="mt-3 text-center text-sm text-muted">
        Or write to{" "}
        <a href={`mailto:${profile.secondaryEmail}`} className="underline underline-offset-4 hover:text-ink">
          {profile.secondaryEmail}
        </a>
      </p>

      <p className="mt-10 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
__FILE_END__

echo "Installing packages..."
if command -v pnpm >/dev/null 2>&1; then
  PM=(pnpm)
else
  PM=(npx -y pnpm@9.15.9)
fi
"${PM[@]}" install --no-frozen-lockfile

echo "Checking the build..."
"${PM[@]}" build
"${PM[@]}" typecheck
"${PM[@]}" lint

echo
echo "Done. Start it with: ${PM[*]} dev"