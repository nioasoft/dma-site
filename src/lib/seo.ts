import type { Metadata } from 'next';
import type { FaqItem } from '@/data/posts/types';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.dma247.net';
export const SITE_NAME = 'DMA - Intelligence in Infrastructure';
export const BRAND_SHORT_NAME = 'DMA';
export const DEFAULT_OG_IMAGE = '/og-image.png';

export function absoluteUrl(path = '/'): string {
    return new URL(path, SITE_URL).toString();
}

export function canonicalUrl(path = '/'): string {
    const url = new URL(path, SITE_URL);
    url.hash = '';
    url.search = '';
    if (url.pathname !== '/' && url.pathname.endsWith('/')) {
        url.pathname = url.pathname.slice(0, -1);
    }
    return url.pathname === '/' ? url.origin : url.toString();
}

/**
 * Intrinsic dimensions of the OG images shipped in /public.
 * Declaring dimensions that do not match the file makes Twitter/LinkedIn crop
 * against the wrong aspect ratio, so every image used as an OG image must be
 * listed here. Unlisted images fall back to omitting dimensions entirely,
 * which is safer than asserting a wrong one.
 */
const OG_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
    '/og-image.png': { width: 1200, height: 630 },
    '/blog-shell-checklist.webp': { width: 1200, height: 800 },
    '/blog-low-voltage-cost.webp': { width: 1200, height: 800 },
    '/blog-wifi7.webp': { width: 1200, height: 800 },
    '/blog-camera-privacy.webp': { width: 1200, height: 800 },
    '/blog-factory-monitoring.webp': { width: 1200, height: 800 },
    '/blog-wifi-mamad.webp': { width: 1200, height: 800 },
    '/images/services/consulting/planning.webp': { width: 1584, height: 680 },
};

const SERVICE_IMAGE_DIMENSIONS = { width: 1584, height: 672 };

const SQUARE_OG_FALLBACK = { width: 1024, height: 1024 };

export function ogImageDimensions(image: string): { width: number; height: number } | undefined {
    if (OG_IMAGE_DIMENSIONS[image]) return OG_IMAGE_DIMENSIONS[image];
    if (image.startsWith('/images/services/')) return SERVICE_IMAGE_DIMENSIONS;
    // Every other OG asset in /public is a 1024x1024 .webp; tests/content.test.ts
    // checks the declared size of each used image against the real file.
    return image.endsWith('.webp') ? SQUARE_OG_FALLBACK : undefined;
}

type PageMetadataOptions = {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    image?: string;
    type?: 'website' | 'article';
    noindex?: boolean;
};

export function createPageMetadata({
    title,
    description,
    path,
    keywords,
    image = DEFAULT_OG_IMAGE,
    type = 'website',
    noindex = false,
}: PageMetadataOptions): Metadata {
    const url = canonicalUrl(path);
    const imageUrl = absoluteUrl(image);
    const dimensions = ogImageDimensions(image);

    return {
        title,
        description,
        keywords,
        alternates: {
            canonical: url,
        },
        robots: noindex
            ? { index: false, follow: true }
            : {
                  index: true,
                  follow: true,
                  googleBot: {
                      index: true,
                      follow: true,
                      'max-image-preview': 'large',
                      'max-snippet': -1,
                      'max-video-preview': -1,
                  },
              },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale: 'he_IL',
            type,
            images: [
                {
                    url: imageUrl,
                    ...dimensions,
                    alt: `${BRAND_SHORT_NAME} - פתרונות מתח נמוך, תקשורת ואבטחה`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [imageUrl],
        },
    };
}

export const FOUNDER_NAME = 'דוד משה אביטבול';

const founderSchema = {
    '@type': 'Person',
    '@id': `${SITE_URL}/about#founder`,
    name: FOUNDER_NAME,
    jobTitle: 'מייסד ומנכ"ל DMA',
    url: canonicalUrl('/about'),
    worksFor: { '@id': `${SITE_URL}/#organization` },
};

export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: BRAND_SHORT_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/logo-transparent.webp'),
    image: absoluteUrl('/og-image.png'),
    email: 'moshe@dma247.net',
    telephone: '+972506883162',
    founder: founderSchema,
    sameAs: [
        'https://br7news.co.il/s/6j5',
        'https://build-in.net/dma/',
    ],
};

export const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    description: 'תכנון וביצוע מערכות מתח נמוך, תקשורת ומיגון למגזר העסקי ולבתי יוקרה',
    url: SITE_URL,
    logo: absoluteUrl('/logo-transparent.webp'),
    image: absoluteUrl('/hero-bg.webp'),
    email: 'moshe@dma247.net',
    telephone: '+972506883162',
    priceRange: '$$$$',
    // Service-area business: work is performed at the client's site, so there is
    // no walk-in storefront address to publish. Google supports this shape via
    // areaServed + a locality-level address.
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'באר שבע',
        addressRegion: 'Southern District',
        addressCountry: 'IL',
    },
    areaServed: [
        { '@type': 'Country', name: 'Israel' },
        { '@type': 'City', name: 'באר שבע' },
        { '@type': 'City', name: 'להבים' },
        { '@type': 'City', name: 'עומר' },
        { '@type': 'City', name: 'מיתר' },
        { '@type': 'City', name: 'כרמית' },
    ],
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: '08:00',
            closes: '18:00',
        },
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Friday',
            opens: '08:00',
            closes: '13:00',
        },
    ],
    serviceType: ['מתח נמוך', 'אבטחה', 'תקשורת', 'בקרת כניסה', 'אודיו וידאו', 'סייבר ופרטיות'],
    parentOrganization: {
        '@id': `${SITE_URL}/#organization`,
    },
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'he-IL',
    publisher: {
        '@id': `${SITE_URL}/#organization`,
    },
};

type BreadcrumbItem = {
    label: string;
    href?: string;
};

export function createBreadcrumbSchema(items: BreadcrumbItem[], path?: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        ...(path ? { '@id': `${canonicalUrl(path)}#breadcrumb` } : {}),
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            item: item.href ? canonicalUrl(item.href) : undefined,
        })),
    };
}

type ServiceSchemaOptions = {
    name: string;
    description: string;
    path: string;
    serviceType: string | string[];
    image?: string;
};

export function createServiceSchema({
    name,
    description,
    path,
    serviceType,
    image = DEFAULT_OG_IMAGE,
}: ServiceSchemaOptions) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${canonicalUrl(path)}#service`,
        name,
        description,
        serviceType,
        url: canonicalUrl(path),
        image: absoluteUrl(image),
        provider: {
            '@id': `${SITE_URL}/#localbusiness`,
        },
        areaServed: localBusinessSchema.areaServed,
        availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: canonicalUrl(path),
            servicePhone: '+972506883162',
        },
    };
}

export function createFaqSchema(items: FaqItem[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'he-IL',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    };
}

export function createArticleSchema({
    title,
    description,
    path,
    image,
    author,
    datePublished,
    dateModified,
    keywords,
    articleSection,
}: {
    title: string;
    description: string;
    path: string;
    image: string;
    author: string;
    /** Required — an Article without a publish date is invalid structured data. */
    datePublished: string;
    dateModified?: string;
    keywords: string[];
    articleSection: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${canonicalUrl(path)}#article`,
        headline: title,
        description,
        image: absoluteUrl(image),
        author: author === FOUNDER_NAME ? founderSchema : { '@type': 'Person', name: author },
        publisher: {
            '@id': `${SITE_URL}/#organization`,
        },
        datePublished,
        dateModified: dateModified ?? datePublished,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl(path),
        },
        keywords: keywords.join(', '),
        articleSection,
        inLanguage: 'he-IL',
    };
}
