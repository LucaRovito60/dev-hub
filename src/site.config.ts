/**
 * Every piece of text and every link on the page lives here.
 * Fork the repo, edit this file, push: that's the whole customisation.
 */

/** Visual tone of a project's status badge. */
export type StatusTone = 'soon' | 'wip' | 'live';

export type IconName = 'github' | 'instagram' | 'tiktok' | 'youtube' | 'linkedin' | 'x' | 'mail' | 'arrow' | 'pin';

/** Built-in illustrations, see src/components/ProjectArt.astro. */
export type ArtName = 'candles' | 'treemap' | 'ranking' | 'waves' | 'documents';

export interface Project {
  name: string;
  /** One or two short sentences. Optional while a project is still under wraps. */
  description?: string;
  status: {
    label: string;
    tone: StatusTone;
  };
  /** Optional detail under the description, e.g. a launch date. */
  note?: {
    text: string;
    /** Machine-readable date (YYYY-MM-DD) if `text` is a date. */
    datetime?: string;
  };
  /** A one-line command to try the project, shown in monospace. */
  command?: string;
  /** Main technologies. */
  tags?: string[];
  /** Leave undefined while there is nothing public to link to. */
  href?: string;
  /** Featured projects get the large card. */
  featured?: boolean;
  /** Optional decorative illustration on the card. */
  art?: ArtName;
  /** Keep the project in the config but leave it off the page. */
  hidden?: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: IconName;
}

export interface SiteConfig {
  /** Public URL of the deployed page, used for canonical and Open Graph tags. */
  url: string;
  /** Link-preview image (1200x630) in public/, used for Open Graph. */
  ogImage: { src: string; alt: string };
  /** BCP 47 language tag of the page content. */
  lang: string;
  title: string;
  description: string;
  profile: {
    name: string;
    /** Short handle shown at the very top, next to the coloured tiles. */
    handle: string;
    /** Finishes the sentence started by the name, in the accent gradient. Keep it to 2-4 words. */
    headline: string;
    tagline: string;
    /** Shown on the main hero tile (1-2 letters) when there is no photo. */
    initials: string;
    /** Optional photo in public/, e.g. { src: '/avatar.jpg', alt: 'Portrait of ...' }. */
    avatar?: { src: string; alt: string };
    location?: string;
    /** Shown under the tagline. */
    interests?: string[];
  };
  /** "What I'm doing now" card. */
  now?: { title: string; items: string[] };
  projects: Project[];
  /** Tools and languages. */
  stack?: { title: string; items: string[] };
  /** Heading above the social links. */
  linksTitle: string;
  links: SocialLink[];
  /** Wide call-to-action card at the bottom. */
  contact?: { title: string; text: string; email: string };
  footer: { text: string; link?: { label: string; href: string } };
}

export const site: SiteConfig = {
  url: 'https://dev-hub-liart.vercel.app',
  ogImage: {
    src: '/og.png',
    alt: 'Luca Rovito: Computer Engineering student building AI tools.',
  },
  lang: 'en',
  title: 'Luca Rovito · Dev Hub',
  description: 'Luca Rovito: Computer Engineering student building AI tools. Projects and links.',

  profile: {
    name: 'Luca Rovito',
    handle: 'lucarovito.dev',
    headline: 'builds AI tools.',
    tagline: 'Computer Engineering student working on Hybrid AI, a trading copilot, and a few open-source projects.',
    initials: 'LR',
    location: 'Lecce, Italy',
    interests: ['Finance', 'AI', 'Cybersecurity'],
  },

  now: {
    title: 'Now',
    items: [
      'Building Hybrid AI, an AI copilot for trading',
      'Studying Computer Engineering',
      'Growing on social: one reel a day on Instagram, TikTok and YouTube',
    ],
  },

  projects: [
    {
      name: 'Hybrid AI',
      description:
        'My main project: a copilot for reading the market. It publishes readings from a proprietary analysis method on a free Telegram channel; the decisions stay yours. Full site coming soon.',
      status: { label: 'Work in progress', tone: 'wip' },
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      href: 'https://hybridaipro.com/',
      featured: true,
      art: 'candles',
    },
    {
      name: 'TokenMap',
      description:
        "See where your repo's tokens go: one command, 100% local. A terminal summary and an interactive treemap flag the large files and the noise before an AI coding agent reads them.",
      status: { label: 'Stable · v1.1', tone: 'live' },
      command: 'npx repo-tokenmap .',
      tags: ['TypeScript', 'Node.js', 'CLI', 'Claude Code skill'],
      href: 'https://github.com/LucaRovito60/repo-tokenmap',
      art: 'treemap',
    },
    {
      name: 'TokenMap Index',
      description:
        'How many tokens do popular open-source repos weigh, and how much of it is noise? A weekly scan of 20 repos built with TokenMap, with treemaps and README badges.',
      status: { label: 'Live · updated weekly', tone: 'live' },
      tags: ['Astro', 'TypeScript', 'GitHub Actions', 'GitHub Pages'],
      href: 'https://lucarovito60.github.io/tokenmap-index/',
      art: 'ranking',
    },
    {
      name: 'SameBand',
      description:
        'CDMA you can see: an interactive lab where several radios share one band and multiuser detection recovers the weak one. Runs entirely in the browser, checked against theory.',
      status: { label: 'Live · v0.1', tone: 'live' },
      tags: ['Svelte', 'TypeScript', 'Python', 'Web Workers'],
      href: 'https://lucarovito60.github.io/sameband/',
      art: 'waves',
    },
    {
      name: 'DocMind',
      description:
        'Local multi-agent system to load and query large sets of documents. Runs 100% offline on Apple Silicon: no data leaves the machine.',
      status: { label: 'Open source', tone: 'live' },
      tags: ['Python', 'LangChain', 'ChromaDB', 'Gradio'],
      href: 'https://github.com/LucaRovito60/docmind',
      art: 'documents',
    },
    {
      name: 'Mind the Gap',
      description:
        "Gender Hack 2025 team project: data analysis of the \"leaky pipeline\" of women in Italy's tech sector, from degree to boardroom.",
      status: { label: 'Hackathon', tone: 'live' },
      tags: ['Python', 'Jupyter', 'Data analysis'],
      href: 'https://github.com/LucaRovito60/GenderHack_Serendipity',
      hidden: true, // replaced by TokenMap on the page
    },
  ],

  stack: {
    title: 'Stack',
    items: [
      'Python',
      'TypeScript',
      'C',
      'Bash',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'LangChain',
      'ChromaDB',
      'Jupyter',
      'Astro',
      'Tailwind CSS',
      'Git',
    ],
  },

  linksTitle: 'Follow along',
  links: [
    {
      label: 'GitHub',
      handle: '@LucaRovito60',
      href: 'https://github.com/LucaRovito60',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'Luca Rovito',
      href: 'https://www.linkedin.com/in/luca-rovito-730411267/',
      icon: 'linkedin',
    },
    {
      label: 'Instagram',
      handle: '@lucarovito.dev',
      href: 'https://www.instagram.com/lucarovito.dev/',
      icon: 'instagram',
    },
    {
      label: 'TikTok',
      handle: '@lucarovito.dev',
      href: 'https://www.tiktok.com/@lucarovito.dev',
      icon: 'tiktok',
    },
    {
      label: 'YouTube',
      handle: '@LucaRovitoDev',
      href: 'https://www.youtube.com/@LucaRovitoDev',
      icon: 'youtube',
    },
  ],

  contact: {
    title: 'Get in touch',
    text: 'Projects, collaborations or just a chat about AI and finance: write me.',
    email: 'lucarovito60@gmail.com',
  },

  footer: {
    text: 'Built with Astro',
    link: { label: 'source on GitHub', href: 'https://github.com/LucaRovito60/dev-hub' },
  },
};
