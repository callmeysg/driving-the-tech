# Kilmer Driving School — Web Redesign

Modern, HTTPS-ready static website for **Kilmer Driving School** (East Brunswick, NJ • NJ License `#000293`), built with **Astro 5**, **Vue 3**, **Tailwind CSS v4**, **GSAP 3**, and **Bun**.

## Local Development

```sh
bun install
bun run dev
```

## Production Build & Type Check

```sh
bun run check
bun run build
bun run preview
```

## Cloudflare Pages Deployment

Connect this GitHub repository in **Cloudflare Pages → Workers & Pages → Create → Pages → Connect to Git** with:

- **Framework preset:** `Astro` (or `None`)
- **Build command:** `bun run build`
- **Build output directory:** `dist`
- **Root directory:** `/`

`astro.config.mjs` automatically reads `CF_PAGES_URL` during Cloudflare Pages builds, and `public/_headers` configures security headers out of the box.

### Switching from Demo Preview to Live Production
1. Set `IS_DEMO = false` in `src/data/school.ts` (removes the `noindex, nofollow` meta tag).
2. Update `public/robots.txt` to allow crawling.
3. Connect a form backend (e.g., Web3Forms, Formspree, or Cloudflare Pages Function) inside `src/components/contact/ContactForm.vue`.
