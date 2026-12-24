import { migratedEssays } from '../data/essay-urls.mjs';

const originalIds = new Map(Array.from(migratedEssays, ([id, slug]) => [slug, id]));

/** Deterministic card paths shared by the page layout and the build-time renderer. */
export function socialImagePath(pathname) {
  const path = pathname.replace(/^\/+|\/+$/g, '');
  if (!path) return '/og-default.png';
  if (path.startsWith('writing/')) {
    const slug = path.slice('writing/'.length);
    return `/og/notes/${originalIds.get(slug) ?? slug}.png`;
  }
  return `/og/pages/${path.replaceAll('/', '--')}.png`;
}

/**
 * New URLs let crawlers see a replaced card family instead of a cached one.
 * The Tap Water essay received a new title and card on December 24.
 */
export const SOCIAL_IMAGE_VERSION = 'editorial-20261224';
