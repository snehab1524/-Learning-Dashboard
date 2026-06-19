# Student Dashboard — Next-Gen Learning

A dark-mode, animated student dashboard built for the Frontend Intern Challenge. Server Components fetch live course data from Supabase; Framer Motion handles every animation.

## Design direction

The visual language (deep near-black canvas, indigo-violet accent, teal secondary highlight, soft glow gradients on hover) is inspired by **ai4education.co.in** — adapted into a bento grid and rebuilt fully on the required stack: Next.js App Router, Supabase, Tailwind, and Framer Motion. No code, components, or data from that site were reused; only the palette and "calm but premium" feel carried over.

## Architecture decisions

**Server / Client split.** `app/dashboard/page.tsx` is a Server Component — it calls Supabase directly via `@supabase/ssr`, so the anon key and query logic never touch the client bundle. It's wrapped in `<Suspense>` with a skeleton fallback. Once data resolves, it's passed as a plain prop into `<BentoGrid>`, which is a Client Component (`"use client"`) because Framer Motion needs the DOM. Every animated tile (`HeroTile`, `CourseCard`, `ActivityTile`, `Sidebar`, `BottomNav`) is also a client component for the same reason — they're the leaves of the tree, kept as small as possible.

**Data fetching & error handling.** `getCourses()` queries the `courses` table ordered by `created_at`. A Supabase error is caught and logged server-side, returning an empty array so the UI degrades to an empty state rather than crashing. `app/dashboard/error.tsx` is a route-level error boundary that catches harder failures (e.g. missing env vars) and offers a retry button.

**Loading states.** Two layers: `app/dashboard/loading.tsx` (Next.js's automatic route-level fallback) and an explicit `<Suspense>` boundary around the async data component, both rendering the same `<BentoGridSkeleton>` with a CSS shimmer animation — no Framer Motion needed for something this simple, which keeps the skeleton render cheap.

**Animation.**
- Bento tiles stagger in via a parent `variants` object with `staggerChildren: 0.08` — children fade in while translating up 14px.
- Card hover uses `whileHover={{ scale: 1.02 }}` with `type: "spring", stiffness: 300, damping: 20` exactly as specified, animating only `transform` and `opacity` so no layout/repaint is triggered.
- Sidebar and bottom-nav active states use `layoutId="active-pill"` — Framer Motion handles the FLIP animation between nav items automatically.
- Course progress bars animate `width` from 0 → value with a slight delay so they read as "filling in" after the card has already landed.

**Icons from data.** `icon_name` is a plain text column (e.g. `"Layers"`, `"Code2"`). `lib/icon-map.ts` maps that string to an actual `lucide-react` component at render time, falling back to `BookOpen` for any unrecognized value so a bad row never breaks the UI.

**No div soup.** Cards use `<article>`, the sidebar uses `<nav>` and `<aside>`, the page body uses `<main>`.

## Responsive behavior

| Breakpoint | Sidebar | Grid |
|---|---|---|
| Desktop (>1024px) | Full width, labels visible | 4-column bento |
| Tablet (768–1024px) | Collapsed to icons (toggle button) | 2-column |
| Mobile (<768px) | Hidden, replaced by bottom nav | 1-column stack |

## Setup

```bash
npm install
cp .env.example .env.local
# paste your Supabase URL + anon key into .env.local
npm run dev
```

## Supabase schema

Run in the Supabase SQL editor:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('System Design Fundamentals', 42, 'Network'),
  ('TypeScript Deep Dive', 90, 'Code2'),
  ('UI Animation with Framer Motion', 30, 'Sparkles');
```

Valid `icon_name` values currently mapped: `Layers`, `Network`, `Code2`, `Sparkles`, `BookOpen`, `Brain`, `Database`, `Palette`, `Rocket`, `Globe`. Extend the map in `lib/icon-map.ts` as needed.

## Challenges faced

- Keeping the hover glow purely on `opacity`/`transform` (no background-color transitions) to satisfy the zero-layout-shift constraint while still getting a soft gradient reveal — solved with an absolutely positioned radial-gradient div whose opacity is toggled via Tailwind's group-hover.
- Coordinating two independent `layoutId` scopes (`active-pill` for desktop, `active-pill-mobile` for the bottom nav) so the sidebar and bottom nav don't visually fight over the same shared element id.
