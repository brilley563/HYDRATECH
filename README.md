# HYDRATECH

The hydra-tech.loc.cc studio website: a React + Vite single-page app with a Supabase-backed
studio console, an inquiry form and a small product shop.

## Run

    pnpm install
    pnpm dev

## Environment

Create `.env.local` in the project root:

    VITE_SUPABASE_URL=...
    VITE_SUPABASE_ANON_KEY=...
    VITE_BACKEND_URL=...

## Scripts

- `pnpm dev` - dev server
- `pnpm build` - production build into `dist/`
- `pnpm preview` - serve the production build
- `pnpm type-check` - TypeScript check
- `pnpm lint` - Biome

## Stack

React 18, React Router 6, Tailwind CSS 3, Supabase, Vite 5.