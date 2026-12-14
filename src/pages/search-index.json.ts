import tools from '../data/tools.json';
import { guides, extraSearchEntries } from '../data/site-index.js';

// Search index as its own cacheable JSON file (perf4 P1-3): the /search
// page no longer inlines every tool into its HTML (was ~85KB / 17KB gzip).
export function GET() {
  const entries = [
    ...extraSearchEntries,
    ...tools.map((t: any) => ({
      href: t.href,
      name: t.name,
      category: t.category,
      desc: t.desc || t.description,
      keywords: `${t.title || ''} ${t.description || ''}`,
    })),
    ...guides.map((g: any) => ({
      href: g.href,
      name: g.title,
      category: `Guide · ${g.topic}`,
      desc: g.desc,
      keywords: g.desc,
    })),
  ].filter((e, i, all) => all.findIndex((x) => x.href === e.href) === i);
  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
