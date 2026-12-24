# Dev Hub

> A minimal, dark, bento-style link-in-bio page for developers. Edit one config file, deploy for free.

![Dev Hub screenshot: a dark bento grid with a profile card, a Now card, featured and regular project cards, a stack card, social links and an email contact card](docs/screenshot.png)

**Live demo:** https://dev-hub-liart.vercel.app

## Features

- Bento grid layout, dark mode, mobile-first (2 columns on phones, 4 on wider screens)
- Ready-made cards: profile with interests, "Now", featured and regular projects (status badge, tech tags, try-it command), stack, social links and an email call to action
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
| `profile` | `name`, one-line `tagline`, `initials` for the avatar (also used for the favicon). Optional: `avatar` photo (`src`, `alt`), `location`, `interests` shown as chips. |
| `now` | Optional "what I'm doing now" card: `title` and a list of `items`. |
| `projects` | Cards with `name`, optional `description`, `status` (`label` plus a `soon`, `wip` or `live` tone), optional `note` (e.g. a launch date), `command` (shown in monospace), `tags` and `href`. `featured: true` makes the large card, `art: 'chart'` adds a decorative chart, `hidden: true` keeps a project in the config but off the page. |
| `stack` | Optional card with your tools as chips: `title` and `items`. |
| `links` | Social tiles: `label`, `handle`, `href`, `icon` (`github`, `linkedin`, `instagram`, `tiktok`, `youtube`, `x` or `mail`). |
| `contact` | Optional wide email card: `title`, `text`, `email`. |
| `footer` | `text` plus an optional `link` (`label`, `href`). |

Leave out an optional section and its card disappears from the page.

Run `npm run build` to check that everything compiles before you push.

## License

[MIT](./LICENSE)
