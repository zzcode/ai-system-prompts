import { sitemapGroups, groupedPages, sitemapResponse } from '../data/sitemap-pages.js';

// Per-market sitemaps (sitemap-ph.xml, sitemap-id.xml, ... sitemap-us.xml
// for the no-prefix U.S./general pages) so Search Console coverage can be
// monitored per market. Same indexable set as /sitemap.xml, partitioned:
// every URL is in exactly one group, noindex pages in none (test-locked).
export function getStaticPaths() {
  return sitemapGroups.map((group) => ({ params: { group } }));
}

export function GET({ params }: { params: { group: string } }) {
  return sitemapResponse(groupedPages(params.group));
}
