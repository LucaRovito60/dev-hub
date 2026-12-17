# Dev Hub

Personal link-in-bio page for a developer (a "Linktree for devs"). Static, dark, fast, mobile-first. Also released as a small open-source template.

## Stack

- Astro (static output, no SSR, no adapter)
- Tailwind CSS
- TypeScript (strict)
- Deploy: Vercel Hobby, auto-deploy on push to `main`

## Hard rules

- **Single source of content:** every text, link and card lives in `src/site.config.ts`. Components never hardcode copy or URLs. Someone forking the repo must be able to personalise the page by editing that one file.
- **Zero cost, zero maintenance:** no backend, no database, no paid service, no API keys, no analytics that need an account.
- **No client-side JavaScript** unless a feature truly needs it. No UI framework (React, Vue, Svelte).
- **Dark mode only.** Bento grid layout. Design for a 375px-wide screen first, then scale up.
- Target Lighthouse 95+ on Performance and Accessibility (mobile).
- Never read, edit or commit anything inside `_claude/`. It is private and gitignored.

## Conventions

- Language: English for code, identifiers, comments, commits and README.
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), small and focused.
- Components: one `.astro` file per card type in `src/components/`.
- Accessibility: semantic HTML, visible focus states, contrast AA or better, `alt` on every image.

## Structure

```
src/
  site.config.ts   # all content (to be created)
  components/      # Bento cards
  layouts/         # base HTML layout, meta tags
  pages/           # index.astro
  styles/          # global CSS / Tailwind entry
public/            # favicon, og image
```

## Commands

- `npm install`: install dependencies (Node >= 22).
- `npm run dev`: local dev server with hot reload at http://localhost:4321.
- `npm run build`: static build into `dist/` (this is what Vercel runs).
- `npm run preview`: serve the built `dist/` locally to check the production output.

Tailwind v4 is wired through the `@tailwindcss/vite` plugin in `astro.config.mjs`; the CSS entry is `src/styles/global.css`, imported by `src/layouts/Layout.astro`.

## Working style

- The owner is learning web development through this project: explain non-obvious choices briefly when you make them.
- Before adding a dependency, say why it is needed. Prefer no dependency.
- Run `npm run build` before declaring a task done.
