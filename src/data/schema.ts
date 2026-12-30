export const SITE_URL = 'https://sithgym.com';
export const SITE_NAME = 'Sith Gym';
export const FOUNDER_NAME = 'Keith Goode';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Physical discipline and self-mastery philosophy founded by Keith Goode. Strength is built through focus, repetition, and resistance.',
    founder: {
      '@type': 'Person',
      name: FOUNDER_NAME,
      url: 'https://keithgoode.com',
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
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

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  publishedDate: Date;
  updatedDate?: Date;
}) {
  return {
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url.startsWith('http') ? opts.url : `${SITE_URL}${opts.url}`,
    datePublished: opts.publishedDate.toISOString(),
    ...(opts.updatedDate ? { dateModified: opts.updatedDate.toISOString() } : {}),
    author: {
      '@type': 'Person',
      name: FOUNDER_NAME,
      url: `${SITE_URL}/about/`,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function videoSchema(opts: {
  title: string;
  description: string;
  url: string;
  uploadDate: string;
  duration?: string;
}) {
  return {
    '@type': 'VideoObject',
    name: opts.title,
    description: opts.description,
    embedUrl: opts.url,
    uploadDate: opts.uploadDate,
    ...(opts.duration ? { duration: opts.duration } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
