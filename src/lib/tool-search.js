// Fold Latin accents and optional Arabic vowel marks without stripping Thai vowels.
export function normaliseSearch(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/đ/g, 'd').replace(/[\s/_.–—-]+/g, ' ').trim();
}

export function searchEntries(entries, query) {
  const key = normaliseSearch(query);
  if (!key) return entries;
  const terms = key.split(' ');
  const matches = [];
  for (const item of entries) {
    const title = normaliseSearch(item.name);
    const all = title + ' ' + normaliseSearch([item.category, item.desc, item.keywords, item.href].join(' '));
    if (!terms.every(word => all.includes(word))) continue;
    const score = title === key ? 0 : title.startsWith(key) ? 1 :
      terms.every(word => title.includes(word)) ? 2 : 3;
    matches.push({score, item});
  }
  return matches.sort((a, b) => a.score - b.score).map(match => match.item);
}
