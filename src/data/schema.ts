export const SITE_URL = 'https://sithgym.com';
export const SITE_NAME = 'Sith Gym';
export const FOUNDER_NAME = 'Keith Goode';
export const DEFAULT_IMAGE = `${SITE_URL}/images/keith-hero-portrait.jpg`;
export const DEFAULT_IMAGE_ALT = 'Keith Goode seated in a dark training room — Sith Gym: Discipline Is Freedom';

export const SECTION_OG = {
  apocryphon: {
    image: '/images/og-apocryphon.jpg',
    alt: 'Sith Gym: The Apocryphon — Field Notes from the Iron and the Page',
  },
} as const;

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER_NAME,
    url: `${SITE_URL}/about/`,
    sameAs: ['https://keithgoode.com'],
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
  hasVideo?: boolean;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE_URL}${opts.url}`;
  return {
    '@type': 'Article',
    '@id': `${fullUrl}#article`,
    headline: opts.title,
    description: opts.description,
    url: fullUrl,
    isPartOf: { '@id': `${fullUrl}#webpage` },
    mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
    image: opts.image || DEFAULT_IMAGE,
    inLanguage: 'en-US',
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords && opts.keywords.length > 0 ? { keywords: opts.keywords.join(', ') } : {}),
    ...(opts.publishedDate ? { datePublished: opts.publishedDate.toISOString() } : {}),
    ...(opts.updatedDate ? { dateModified: opts.updatedDate.toISOString() } : {}),
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    ...(opts.hasVideo ? { video: { '@id': `${fullUrl}#video` } } : {}),
  };
}

function toIsoDuration(input?: string): string | undefined {
  if (!input) return undefined;
  const trimmed = input.trim();
  if (!trimmed) return undefined;
  if (/^PT(?:\d+H)?(?:\d+M)?(?:\d+S)?$/i.test(trimmed)) return trimmed.toUpperCase();
  const parts = trimmed.split(':').map((n) => parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return undefined;
  if (parts.length === 2) {
    const [m, s] = parts;
    return `PT${m}M${s}S`;
  }
  if (parts.length === 3) {
    const [h, m, s] = parts;
    return `PT${h}H${m}M${s}S`;
  }
  return undefined;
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
  pageUrl?: string;
  uploadDate: string;
  duration?: string;
}) {
  const ytId = extractYouTubeId(opts.url);
  const fullPageUrl = opts.pageUrl
    ? opts.pageUrl.startsWith('http')
      ? opts.pageUrl
      : `${SITE_URL}${opts.pageUrl}`
    : undefined;
  const isoDuration = toIsoDuration(opts.duration);
  return {
    '@type': 'VideoObject',
    ...(fullPageUrl ? { '@id': `${fullPageUrl}#video` } : {}),
    name: opts.title,
    description: opts.description,
    embedUrl: ytId ? `https://www.youtube-nocookie.com/embed/${ytId}` : opts.url,
    ...(ytId ? { contentUrl: `https://www.youtube.com/watch?v=${ytId}` } : {}),
    thumbnailUrl: ytId
      ? [`https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`]
      : [DEFAULT_IMAGE],
    uploadDate: opts.uploadDate,
    ...(isoDuration ? { duration: isoDuration } : {}),
    ...(fullPageUrl ? { isPartOf: { '@id': `${fullPageUrl}#webpage` } } : {}),
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
