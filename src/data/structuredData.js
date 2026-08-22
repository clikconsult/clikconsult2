export const SITE_URL = 'https://clikconsult.com.ng';
const BUSINESS_NAME = 'Clikconsult';
const BUSINESS_PHONE = '+2349038544515';
const BUSINESS_EMAIL = 'contact@clikconsult.com.ng';
const BUSINESS_LOGO = `${SITE_URL}/logo-full.png`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: BUSINESS_LOGO,
  email: BUSINESS_EMAIL,
  telephone: BUSINESS_PHONE,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uyo',
    addressRegion: 'Akwa Ibom',
    addressCountry: 'NG',
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#localbusiness`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: BUSINESS_PHONE,
  email: BUSINESS_EMAIL,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uyo',
    addressRegion: 'Akwa Ibom',
    addressCountry: 'NG',
  },
  areaServed: ['Uyo', 'Akwa Ibom', 'Lagos', 'Abuja', 'Port Harcourt', 'Nigeria'],
};

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleSchema(post) {
  let isoDate;
  try {
    const parsed = new Date(post.date);
    if (!Number.isNaN(parsed.getTime())) isoDate = parsed.toISOString();
  } catch {
    isoDate = undefined;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
    ...(isoDate && { datePublished: isoDate }),
    author: { '@type': 'Person', name: 'Akan Udoette' },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_NAME,
      logo: { '@type': 'ImageObject', url: BUSINESS_LOGO },
    },
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
