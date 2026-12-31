# Dev Hub

> A minimal, dark, bento-style link-in-bio page for developers. Edit one config file, deploy for free.

![Dev Hub screenshot: a dark page with a large gradient headline and floating 3D tiles, followed by a bento grid of illustrated project cards, social links, a Now card, a stack card and an email card](docs/screenshot.png)

**Live demo:** https://dev-hub-liart.vercel.app

## Features

- Bento grid layout, dark mode, mobile-first (one column on phones, six on wider screens)
- 3D hero, scroll-driven animations and a progress bar, all in CSS (they switch off for visitors who prefer reduced motion)
- Ready-made cards: featured and regular projects (illustration, status, tech tags, try-it command), social links, "Now", stack and an email call to action
- Self-hosted fonts (Inter and JetBrains Mono, SIL Open Font License)
- All content in a single `src/site.config.ts`
- Static output: no backend, no database, no tracking
- Zero client-side JavaScript, Lighthouse 100 on mobile
- Favicon generated from your initials, Open Graph tags for link previews
- Free to host on Vercel

## Use it as a template

1. Click **Use this template** on GitHub to create your own copy.
2. Edit `src/site.config.ts` with your bio, projects and links.
3. Replace `public/og.png` with your own 1200×630 link-preview image (optional, but the default one shows my name).
4. On [vercel.com](https://vercel.com), choose **Add New → Project**, import your repo and click **Deploy**. Astro is detected automatically; no environment variables are needed.
5. Put the `*.vercel.app` URL in your Instagram (or any) bio. Every push to `main` redeploys in about 20 seconds.

## Local development

```bash
npm install
npm run dev
```

## Configuration

Everything lives in `src/site.config.ts`, typed so your editor tells you what is missing:

| Field | What it does |
| --- | --- |
| `url` | Public URL of your deployment (canonical and Open Graph tags). |
| `ogImage` | `src` and `alt` of the link-preview image in `public/`. |
| `lang`, `title`, `description` | Page language, browser tab title and link-preview text. |
| `profile` | `name`, `handle`, `headline` (2-4 words in the accent gradient, right after your name), `tagline`, `initials` for the main hero tile (also used for the favicon). Optional: `avatar` photo (`src`, `alt`), `location`, `interests`. |
| `now` | Optional "what I'm doing now" card: `title` and a list of `items`. |
| `projects` | Cards with `name`, optional `description`, `status` (`label` plus a `soon`, `wip` or `live` tone), optional `note` (e.g. a launch date), `command` (shown in monospace), `tags` and `href`. `featured: true` makes the large card, `art` adds an illustration (`candles`, `treemap`, `ranking`, `waves` or `documents`), `hidden: true` keeps a project in the config but off the page. |
| `stack` | Optional card with your tools: `title` and `items`. |
| `linksTitle`, `links` | Heading and social links: `label`, `handle`, `href`, `icon` (`github`, `linkedin`, `instagram`, `tiktok`, `youtube`, `x` or `mail`). |
| `contact` | Optional wide email card: `title`, `text`, `email`. |
| `footer` | `text` plus an optional `link` (`label`, `href`). |

Colours and fonts are the tokens at the top of `src/styles/global.css`.

Leave out an optional section and its card disappears from the page.

Run `npm run build` to check that everything compiles before you push.

## License

[MIT](./LICENSE)
