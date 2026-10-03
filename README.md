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


RESEND_API_KEY='<your-server-side-key>'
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


## Cinematic landing redesign

- `/` and `/banks`: bank landing, document intelligence, covenant/risk workflows and portfolio context.
- `/companies` and `/business`: company landing, bank requests, verification, messaging and financing.
- `/book`: demo inquiry with email fallback. The existing contact form appears only when `CONTACT_FORM_ENABLED=true` and server-side email delivery is configured and verified. Email compose is the default.
- Calendar embeds are opt-in: set `NEXT_PUBLIC_BOOKING_ENABLED=true` **only after verifying** `NEXT_PUBLIC_BOOKING_URL`. The legacy Calendly URL returned an invalid-URL page during review.

The design uses Herald's green/sage palette, a procedural Three.js sculpture, GSAP scroll storytelling, keyboard-accessible workflow tabs and interactive sample scenarios. Demo data is explicitly illustrative; the site makes no claims about certifications, customer counts or measured savings. The local uncommitted `landing/companies` copy was reviewed as product reference but not overwritten.

Motion respects `prefers-reduced-motion`. The hero includes a pause control, the 3D renderer pauses off screen, and a CSS sculpture remains available without WebGL. Desktop pinning runs only on sufficiently tall/wide screens; smaller screens use direct controls.

Validation: `pnpm exec tsc --noEmit`, `pnpm build`, and Biome checks for changed files. Browser review covers desktop/mobile layout, audience navigation, workflow tabs and arrow-key controls, scenario switching, FAQ, menu and the demo inquiry route. No test emails or bookings are sent.
