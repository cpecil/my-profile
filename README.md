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
