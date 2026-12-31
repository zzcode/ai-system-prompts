// Match the preferred language to a suggested hub. Navigation always stays explicit.
export const LOCALE_HUBS = {
  us: '/',
  ph: '/ph',
  th: '/th',
  es: '/es',
  ar: '/ar',
  uk: '/uk',
  ng: '/ng',
  ke: '/ke',
  id: '/id',
  vi: '/vi',
};

export function localeForLanguageTag(tag) {
  const lang = String(tag || '').toLowerCase();
  if (!lang) return null;
  if (lang.startsWith('th')) return 'th';
  if (lang.startsWith('es')) return 'es';
  if (lang.startsWith('ar')) return 'ar';
  if (lang.startsWith('tl') || lang.startsWith('fil') || lang === 'en-ph') return 'ph';
  if (lang === 'en-gb') return 'uk';
  if (lang === 'en-ng') return 'ng';
  if (lang === 'en-ke') return 'ke';
  if (lang.startsWith('vi')) return 'vi';
  if (lang.startsWith('id') || lang.startsWith('in')) return 'id';
  if (lang.startsWith('en')) return 'us';
  return null;
}

export function detectLocale(languageTags) {
  for (const tag of languageTags || []) {
    const locale = localeForLanguageTag(tag);
    if (locale) return locale;
  }
  return 'us';
}

// A saved choice is more useful than browser language for people living abroad.
export function suggestedMarket(languageTags, preference) {
  const code = Object.hasOwn(LOCALE_HUBS, preference) ? preference : detectLocale(languageTags);
  return code === 'us' ? null : code;
}
