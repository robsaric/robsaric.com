import { OG_SITE_CARD } from './og-card.mjs';

/**
 * Site-wide configuration. Values marked TODO are unset on purpose:
 * components render nothing for an unset link rather than a dead one.
 * See docs/COPY.md "Verification table" (V12).
 */
export const SITE = {
  name: 'Rob Saric',
  title: `Rob Saric · ${OG_SITE_CARD.heading}`,
  description:
    'Rob Saric writes about building software for small teams, using AI at work and making time for family and community in Ottawa.',
  url: 'https://robsaric.com',
  locale: 'en',
  author: {
    id: 'https://robsaric.com/#rob-saric',
    name: 'Rob Saric',
    jobTitle: 'Founder and builder',
    location: 'Ottawa',
  },
  caretricsUrl: 'https://caretrics.com',
  clinicOperations: {
    href: 'https://www.clinicoperations.com/',
    label: 'Visit ClinicOperations',
  },
  /**
   * Hero CTA destination (Rob, 2026-08-24): the product explainer continues
   * the "See how Caretrics works" promise better than the root. Verified live
   * 2026-08-24. Nav, footer, and the 02 section button keep the root.
   */
  caretricsProductUrl: 'https://caretrics.com/product',
  crxoUrl: 'https://crxo.com/',
  togetherenUrl: 'https://www.togetheren.com/#retainer',
  unpluggedCanadaUrl: 'https://www.unpluggedcanada.com/',
  email: 'rob@caretrics.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/robertsaric/',
    instagram: 'https://www.instagram.com/rob_saric/',
    /** Undecided whether to keep X. Empty string hides the link. */
    x: '',
    github: 'https://github.com/robsaric',
    /** Public repo for "View source". */
    source: 'https://github.com/robsaric/robsaric.com',
  },
} as const;

export type SiteLinkKey = keyof typeof SITE.links;
