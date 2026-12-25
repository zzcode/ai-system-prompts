import { indexablePages, sitemapResponse } from '../data/sitemap-pages.js';

// Main sitemap: the full indexable set (168 pages after the 2026-12-24
// contraction; noindex pages stay live but out). Per-market groups live in
// sitemap-[group].xml.ts and partition this same set.
export function GET() {
  return sitemapResponse(indexablePages);
}
