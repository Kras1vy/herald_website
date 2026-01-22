# Herald Website — Architecture

This repo is a **marketing site** built on **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, and **Biome**.

## Principles

- **Routes are composition-only**: pages in `app/` should mainly compose sections/components and not contain UI primitives.
- **Design tokens over custom CSS**: `app/globals.css` holds only tokens (CSS variables) and a small set of global a11y defaults.
- **Reusable UI is semantic**: `components/ui/*` exposes small building blocks (Container, Button, Section, etc.).
- **Feature components are grouped by domain**: `components/marketing/*`.
- **Utilities are framework-agnostic**: `lib/*` contains helpers (e.g. `cn`) and pure functions.

## Folder structure

```
app/
  layout.tsx              # Root layout (fonts + metadata + shell)
  globals.css             # Tailwind import + tokens + minimal globals
  (marketing)/
    layout.tsx            # Marketing shell (nav + frame)
    page.tsx              # Home (marketing)
    materials/page.tsx    # Marketing materials / assets hub

components/
  ui/                     # Shared primitives (no business copy)
  marketing/              # Homepage sections & marketing-specific blocks

lib/
  cn.ts                   # className composition helper

content/
  materials.ts            # structured marketing material metadata
```

## Environment variables

- `NEXT_PUBLIC_BOOKING_URL`: Public booking link (Google Calendar appointment schedule or Calendly).
- `NEXT_PUBLIC_CONTACT_EMAIL`: Public contact email shown in the header/footer.
