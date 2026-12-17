/**
 * Every piece of text and every link on the page lives here.
 * Fork the repo, edit this file, push: that's the whole customisation.
 */

/** Visual tone of a project's status badge. */
export type StatusTone = 'soon' | 'wip' | 'live';

export interface Project {
  name: string;
  /** One or two short sentences. */
  description: string;
  status: {
    label: string;
    tone: StatusTone;
  };
  /** Optional detail under the status, e.g. a launch date. */
  note?: {
    text: string;
    /** Machine-readable date (YYYY-MM-DD) if `text` is a date. */
    datetime?: string;
  };
  /** Leave undefined while there is nothing public to link to. */
  href?: string;
  /** Featured projects get the large card. */
  featured?: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: 'github' | 'instagram';
}

export interface SiteConfig {
  /** Public URL of the deployed page, used for canonical and Open Graph tags. */
  url: string;
  /** BCP 47 language tag of the page content. */
  lang: string;
  title: string;
  description: string;
  profile: {
    name: string;
    tagline: string;
    /** Shown in the avatar circle (1-2 letters). */
    initials: string;
  };
  projects: Project[];
  links: SocialLink[];
  footer: string;
}

export const site: SiteConfig = {
  url: 'https://dev-hub-liart.vercel.app',
  lang: 'en',
  title: 'Luca Rovito · Dev Hub',
  description: 'Luca Rovito: Computer Engineering student building AI tools. Projects and links.',

  profile: {
    name: 'Luca Rovito',
    tagline:
      'Computer Engineering student building Hybrid AI, a trading copilot, and other AI tools. Into finance, AI and cybersecurity.',
    initials: 'LR',
  },

  projects: [
    {
      name: 'TokenMap',
      // TODO(content): one-line description from Luca.
      description: 'My next project, built in public.',
      status: { label: 'Coming soon', tone: 'soon' },
      note: { text: 'Launching 8 January 2027', datetime: '2027-01-08' },
      featured: true,
      // href: 'https://github.com/LucaRovito60/tokenmap', // when the repo is public
    },
    {
      name: 'Everyday AI',
      // TODO(content): one-line description from Luca.
      description: 'Small experiments with AI for everyday tasks.',
      status: { label: 'Work in progress', tone: 'wip' },
    },
  ],

  links: [
    {
      label: 'GitHub',
      handle: '@LucaRovito60',
      href: 'https://github.com/LucaRovito60',
      icon: 'github',
    },
    {
      label: 'Instagram',
      handle: '@luca__r__',
      href: 'https://www.instagram.com/luca__r__/',
      icon: 'instagram',
    },
  ],

  footer: 'Built with Astro · open source on GitHub',
};
