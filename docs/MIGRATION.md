# Migration from the WordPress site

The current robsaric.com is WordPress (nginx/PHP, Plesk, Site Kit) with the REST API open at `https://robsaric.com/wp-json/wp/v2/`. Sitemap: 44 URLs (38 posts + home, about, contact, blog, work, links). Posts run from July 2009 to February 2019.

## URL plan

| Old | New | How |
|---|---|---|
| `/` | `/` | rebuilt |
| `/about/` | `/about/` | rebuilt (same URL) |
| `/contact/` | `/contact/` | rebuilt (same URL) |
| `/blog/` | `/archive/` | 301 |
| `/work/` | `/#caretrics` | 301 |
| `/links/` | `/` | 301 |
| `/<post-slug>/` (38) | `/archive/<post-slug>/` | 301, both with and without trailing slash |
| `/feed/` | `/rss.xml` | 301 |
| (new) | `/field-notes/`, `/field-notes/<slug>/`, `/principles/`, `/rss.xml`, `/sitemap-index.xml` | new |

Redirect source of truth: `src/data/legacy-redirects.mjs`, consumed by `astro.config.mjs` (`redirects`). With the Vercel adapter these become platform 301s; in a plain static build Astro emits meta-refresh pages with a canonical link, which is a weaker but valid signal.

Why `/archive/` and not the same root slugs: keeping 38 root-level slugs alongside the new routes would make the root namespace permanently hostage to 2009 titles. A single 301 hop is the standard cost. Do not add a second hop later (never redirect `/archive/x` somewhere else).

## Essay addresses

Publish new essays at `/writing/short-descriptive-slug/`. Keep the publication and revision dates in frontmatter. The published October 2026 essays have a permanent 301 from each dated `/field-notes/` address, including the links on the GitHub profile. The pairs in `src/data/essay-urls.mjs` also preserve the original RSS identifiers and share image addresses.

## Importing the posts

`pnpm import:legacy` (script: `scripts/import-legacy.mjs`) does the following, idempotently:

1. Fetches `wp-json/wp/v2/posts?per_page=100&_fields=slug,date,modified,title,content,excerpt,categories,link` and `wp-json/wp/v2/categories`.
2. For each slug in `LEGACY_POST_SLUGS`, converts `content.rendered` HTML to Markdown (turndown, with `<pre>`/`<code>` and images preserved), decodes entities in the title, and writes `src/content/archive/<slug>.md` with frontmatter `title, date, originalUrl, excerpt, categories`.
3. Downloads any `wp-content/uploads` images referenced in the post into `public/archive/<slug>/` and rewrites the image URLs to that path, so nothing on the archive depends on the WordPress host staying up.
4. Skips a post whose file already exists unless `--force`.
5. Prints a summary and exits non-zero on any fetch failure so a partial import is visible.

After importing, run `pnpm build` and spot-check three posts against the live site (headings, lists, images, links).

### Import log (2026-08-18)

- `pnpm import:legacy` pulled all 38 posts; 9 images under `robsaric.com/wp-content/uploads` were localized to `public/archive/<slug>/`.
- 23 image references and 2 links pointed at `robertsaric.com` (an older domain; the files are not in the current media library either, so they were already broken on the live site). They were removed from the imported Markdown by a one-time cleanup: dead images dropped, dead links unwrapped to their text. Affected posts: 7-lessons-learned-while-building-a-startup, 7-of-the-most-extraordinary-people (14 portraits), continually-disrupt-and-reinvent-yourself, dont-be-an-organizational-houdini, entering-beast-mode, thank-you-steve-jobs, the-humble-rainmaker, treat-contractors-well, why-entrepreneurs-should-have-a-bit-of-an-ego, 9-steps-to-creating-your-sales-battlecard, alignment.
- A `--force` re-import would bring the dead references back; if you ever re-import, re-apply the same cleanup (or extend the script to drop `robertsaric.com` references).

Old posts are kept as written and are exempt from `pnpm lint:copy` by path (`src/content/archive`). Do not edit their prose. If a post is truly not worth keeping, remove it from the collection but keep its redirect pointing at `/archive/`.

### robertsaric.com still resolves (corrected 2026-08-29)

The import log above said that domain no longer resolved. It does: `http://robertsaric.com/<path>` 301s path for path to `https://robsaric.com/<path>`. So every legacy path Google still holds for the old domain arrives here, and any path without an entry in `src/data/legacy-redirects.mjs` lands on a hard 404. Retired nav pages and two renamed post slugs were added to that file 2026-08-29.

Still open: roughly twenty legacy posts exist in the Wayback CDX index for both domains but were never imported (they predate the 38, and `/something-from-nothing/` is being handed out by web search today). They 404. Two honest options, Rob's call: import them into `src/content/archive/` the way the 38 were imported, which makes the URLs real again, or leave them 404 so search drops them. A blanket 301 to `/archive/` is the wrong answer for content that no longer exists; Google reads that as a soft 404.

## Cutover checklist

1. `pnpm gate` green; all `[VERIFY]` items in `docs/COPY.md` cleared or removed from the page.
2. ~~`/how-i-counted/` written (V5) or the `$127,000` metric removed from the Evidence band.~~ **Closed for good 2026-08-24:** `/how-i-counted/` is built, Rob confirmed the four gaps and amounts (unbilled claims $52,000, no-shows $37,000, missed re-bookings $24,000, missing re-evaluations $14,000), and the metric is back in the Evidence band with its "How I counted this →" link. (Interim state 2026-08-19 to 08-24: the metric was cut so nothing unsupported was on the page.)
3. Newsletter endpoint set (`PUBLIC_NEWSLETTER_ENDPOINT`) or the card ships in its no-form state.
4. `src/data/site.ts` links set (LinkedIn, X, GitHub, View source, email).
5. Deploy to Vercel preview; run the redirect check: `node scripts/check-redirects.mjs https://<preview>` should report 301 for every legacy URL (script to add when the preview exists).
6. Point DNS; keep the WordPress host up read-only for 30 days; then run the same redirect check against production and submit the new sitemap in Search Console.
7. Retire the WordPress host.
