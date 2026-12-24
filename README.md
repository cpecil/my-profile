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

## Contact form

1. In Resend, verify your sending domain and create an API key.
2. Add `RESEND_API_KEY`, `CONTACT_FROM` and `CONTACT_TO` (see `.env.example`) to your host, then redeploy.
3. Send yourself a test message.

Email designs are in `emails/templates.ts`. The built-in rate limit is basic, so add a captcha or your host's firewall rules if you get spam.
