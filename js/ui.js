export const escape = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);

const paths = {
  arrow:'M4 12h15m-6-6 6 6-6 6', left:'m15 5-7 7 7 7', right:'m9 5 7 7-7 7',
  globe:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-10-10h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z',
  menu:'M3 6h18M3 12h18M3 18h18', close:'m6 6 12 12M18 6 6 18', plus:'M12 5v14M5 12h14',
  search:'m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  home:'m3 10 9-7 9 7v10H3V10Zm6 10v-7h6v7', page:'M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6',
  services:'m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10', partners:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5',
  news:'M4 5h16v14H4V5Zm3 4h5v5H7V9Zm8 0h2m-2 4h2m-10 3h10', mail:'M3 5h18v14H3V5Zm0 1 9 7 9-7',
  settings:'M4 7h16M4 17h16m-11-7V4m6 10v6', exit:'M11 4H4v16h7m1-8h10m-4-4 4 4-4 4',
  instagram:'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2-5h.01',
  linkedin:'M5 10v9m0-14h.01M10 19v-9m0 4a4 4 0 0 1 8 0v5',
};
export const icon = (name, className = '') => `<svg class="icon ${className}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

export function safeImage(value = '') {
  return /^(?:\/images\/[\w.-]+|https:\/\/[^\s]+|data:image\/(?:png|jpeg|webp|gif);base64,[\w+/=]+)$/i.test(value) ? value : '';
}
export const safeLink = (value = '') => /^https:\/\/[^\s]+$/i.test(value) ? value : '';

export function picture(value, alt = '', width = 800, className = '', eager = false) {
  const src = safeImage(value);
  if (!src) return `<span class="image-placeholder ${className}" aria-hidden="true"><img src="/images/mark.svg" alt=""></span>`;
  const optimized = /^\/images\/.*\.webp$/.test(src) ? `/.netlify/images?url=${src}&w=${width}&fm=webp` : src;
  return `<img class="${className}" src="${escape(optimized)}"${optimized !== src ? ` data-original="${escape(src)}"` : ''} alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

export function brand(settings, href = '/') {
  const label = `${settings.name.en} | ${settings.name.ar}`;
  return `<a class="brand" href="${href}" aria-label="${escape(label)}">${picture(settings.logo || '/images/mark.svg')}<span dir="ltr"><b>${escape(settings.name.en)}</b><i></i><strong lang="ar">${escape(settings.name.ar)}</strong></span></a>`;
}

export const dateLabel = (value, language) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA-u-ca-gregory' : 'en-GB', { dateStyle:'medium', timeZone:'UTC' }).format(date);
};

document.addEventListener('error', event => {
  const target = event.target;
  if (target instanceof HTMLImageElement && target.dataset.original) {
    target.src = target.dataset.original;
    delete target.dataset.original;
  }
}, true);
