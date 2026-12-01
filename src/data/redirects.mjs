import { buildLegacyRedirects } from './legacy-redirects.mjs';
import { migratedEssays } from './essay-urls.mjs';

/** Preserve the historical WordPress map and apply later site moves here. */
export function buildSiteRedirects() {
  const redirects = buildLegacyRedirects();
  delete redirects['/writing'];
  redirects['/field-notes'] = { status: 301, destination: '/writing/' };
  for (const [id, slug] of migratedEssays) {
    redirects[`/field-notes/${id}`] = { status: 301, destination: `/writing/${slug}/` };
  }
  redirects['/toolbox/interview-your-draft'] = { status: 301, destination: '/toolbox/interview-draft-edit/' };
  return redirects;
}
