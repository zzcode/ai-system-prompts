// Browser-language -> market matching for the first-visit homepage
// redirect and the language switcher preference.
//
// Rules (2026-12-14):
// - Only the homepage, only on the first visit, auto-matches the browser
//   language. Inner pages never redirect (SEO + shared links stay intact).
// - A manual switch saves a preference that outranks the browser language:
//   after that, no automatic jump ever happens again.
// - Detection walks navigator.languages in the user's own priority order
//   and stops at the first language we serve.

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

// Decide the automatic jump. Returns a hub path to replace-redirect to,
// or null to stay. `preference` is a saved manual choice; `autoDone`
// marks that the one automatic match has already happened.
export function autoRedirectTarget({ pathname, languageTags, preference, autoDone }) {
  if (pathname !== '/' && pathname !== '') return null;
  if (preference || autoDone) return null;
  const locale = detectLocale(languageTags);
  return locale === 'us' ? null : LOCALE_HUBS[locale];
}
