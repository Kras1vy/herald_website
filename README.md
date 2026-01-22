# herald-website

Marketing site built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Biome**.

## Prerequisites

- **Node.js**: install the current LTS (recommended).
  - Verify:
    - `node -v`
    - `npm -v`
- **pnpm**: this repo uses pnpm (see `package.json#packageManager`).

## Install pnpm (if you don’t have it)

### Option A (recommended): Corepack

Corepack ships with modern Node and pins the exact pnpm version declared by the repo.

```bash
corepack enable
corepack prepare pnpm@10.28.1 --activate
pnpm -v
```

### Option B: install pnpm via npm

```bash
npm i -g pnpm@10.28.1
pnpm -v
```

## Setup env

Create `.env.local` in the repo root (optional but recommended):

```bash
"link to hamza's google calendar"
NEXT_PUBLIC_BOOKING_URL=

"Public contact email (shown in footer/CTAs)"
NEXT_PUBLIC_CONTACT_EMAIL=hamza@heraldlabs.ca


RESEND_API_KEY='re_PEx2ZRi7_8HotAkeLCypucMmxNqYc251Y'
```
```bash
pnpm i
pnpm dev
```

Then open `http://localhost:3000`.

## Scripts

- **`pnpm dev`**: start dev server
- **`pnpm build`**: production build
- **`pnpm start`**: run production server
- **`pnpm check`**: lint + format check (Biome)
- **`pnpm check:write`**: auto-fix (Biome)

## Troubleshooting

- **`pnpm: command not found`**: install pnpm via Corepack or npm (see above).
- **Wrong pnpm version**: run `corepack prepare pnpm@10.28.1 --activate`.
