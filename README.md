# Eker Erşan | Hair artist and educator

Bilingual personal brand site for hair artist and educator Eker Erşan. Ported from `Eker Erşan _ Hair artist and educator.html` into Next.js.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4 (base pipeline; page styles live in `app/globals.css`)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Content

- Default language is Turkish. The nav toggle switches to English and stores the choice in `localStorage`.
- Photos live in `public/assets/images` and are mapped in `lib/site.ts` (`PHOTOS`).
- Contact uses the phone number and Instagram profile from the source HTML.

## Environment

No environment variables are required.

## Deployment

Build with `npm run build` and serve with `npm run start`, or deploy the Next.js app to a Node host such as Vercel.
