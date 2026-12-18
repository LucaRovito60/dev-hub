# Dev Hub

> A minimal, dark, bento-style link-in-bio page for developers. Edit one config file, deploy for free.

![Dev Hub screenshot: a dark bento grid with a profile card, a project card and GitHub and Instagram links](docs/screenshot.png)

**Live demo:** https://dev-hub-liart.vercel.app

## Features

- Bento grid layout, dark mode, mobile-first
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
| `profile` | `name`, one-line `tagline` and `initials` for the avatar. |
| `projects` | Cards with `name`, `description`, `status` (`soon`, `wip` or `live` tone), optional `note` (e.g. a launch date), optional `command` (shown in monospace), optional `tags` and `href`. Set `featured: true` for the large card, `hidden: true` to keep it off the page for now. |
| `links` | Social tiles: `label`, `handle`, `href`, `icon` (`github` or `instagram`). |
| `footer` | Small text at the bottom. |

Run `npm run build` to check that everything compiles before you push.

## License

[MIT](./LICENSE)
