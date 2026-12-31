export const SITE_URL = 'https://sithgym.com';
export const SITE_NAME = 'Sith Gym';
export const FOUNDER_NAME = 'Keith Goode';
export const DEFAULT_IMAGE = `${SITE_URL}/images/keith-hero-portrait.jpg`;
export const DEFAULT_IMAGE_ALT = 'Keith Goode seated in a dark training room — Sith Gym: Discipline Is Freedom';

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER_NAME,
    url: 'https://keithgoode.com',
    image: DEFAULT_IMAGE,
    jobTitle: 'Founder',
    worksFor: { '@id': `${SITE_URL}/#organization` },
  };
}

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.svg`,
    },
    image: DEFAULT_IMAGE,
    description:
      'Physical discipline and self-mastery philosophy founded by Keith Goode. Strength is built through focus, repetition, and resistance.',
    founder: { '@id': `${SITE_URL}/#founder` },
    sameAs: [
      'https://www.youtube.com/@SithGym',
      'https://www.tiktok.com/@sith.gym',
      'https://www.instagram.com/sithgym/',
    ],
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'en-US',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function webpageSchema(opts: {
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage';
  url: string;
  name: string;
  description: string;
  image?: string;
  mainEntityId?: string;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE_URL}${opts.url}`;
  return {
    '@type': opts.type || 'WebPage',
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: opts.name,
    description: opts.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: opts.image || DEFAULT_IMAGE,
    },
    ...(opts.mainEntityId ? { mainEntity: { '@id': opts.mainEntityId } } : {}),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function itemListSchema(opts: {
  name: string;
  description?: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) {
  return {
    '@type': 'ItemList',
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  publishedDate?: Date;
  updatedDate?: Date;
  section?: string;
  keywords?: string[];
  image?: string;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE_URL}${opts.url}`;
  return {
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: fullUrl,
    mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
    image: opts.image || DEFAULT_IMAGE,
    inLanguage: 'en-US',
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords && opts.keywords.length > 0 ? { keywords: opts.keywords.join(', ') } : {}),
    ...(opts.publishedDate ? { datePublished: opts.publishedDate.toISOString() } : {}),
    ...(opts.updatedDate ? { dateModified: opts.updatedDate.toISOString() } : {}),
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.hostname.includes('youtu.be')) return u.pathname.replace(/^\//, '').slice(0, 11) || null;
    const v = u.searchParams.get('v');
    if (v) return v.slice(0, 11);
    const parts = u.pathname.split('/').filter(Boolean);
    const idx = parts.findIndex((p) => p === 'embed' || p === 'shorts');
    if (idx !== -1 && parts[idx + 1]) return parts[idx + 1].slice(0, 11);
  } catch {
    return null;
  }
  return null;
}

export function videoSchema(opts: {
  title: string;
  description: string;
  url: string;
  uploadDate: string;
  duration?: string;
}) {
  const ytId = extractYouTubeId(opts.url);
  return {
    '@type': 'VideoObject',
    name: opts.title,
    description: opts.description,
    embedUrl: ytId ? `https://www.youtube-nocookie.com/embed/${ytId}` : opts.url,
    ...(ytId ? { thumbnailUrl: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` } : {}),
    uploadDate: opts.uploadDate,
    ...(opts.duration ? { duration: opts.duration } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
