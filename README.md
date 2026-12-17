# Dev Hub

> A minimal, dark, bento-style link-in-bio page for developers. Edit one config file, deploy for free.

<!-- TODO: screenshot or GIF here -->

**Live demo:** https://dev-hub-liart.vercel.app

## Features

- Bento grid layout, dark mode, mobile-first
- All content in a single `src/site.config.ts`
- Static output: no backend, no database, no tracking
- Free to host on Vercel

## Use it as a template

1. Click **Use this template** on GitHub (or fork the repo).
2. Edit `src/site.config.ts` with your bio, links and cards.
3. Import the repo in Vercel and deploy.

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
| `lang`, `title`, `description` | Page language, browser tab title and link-preview text. |
| `profile` | `name`, one-line `tagline` and `initials` for the avatar. |
| `projects` | Cards with `name`, `description`, `status` (`soon`, `wip` or `live` tone), optional `note` (e.g. a launch date), optional `href`. Set `featured: true` for the large card. |
| `links` | Social tiles: `label`, `handle`, `href`, `icon` (`github` or `instagram`). |
| `footer` | Small text at the bottom. |

Run `npm run build` to check that everything compiles before you push.

## License

[MIT](./LICENSE)
