import { blogPosts } from '@/data/blogPosts';
import { caseStudies } from '@/data/caseStudies';
import { canonicalUrl } from '@/lib/seo';
import type { MetadataRoute } from 'next';

type ChangeFrequency = MetadataRoute.Sitemap[number]['changeFrequency'];
type StaticPage = [path: string, lastModified: string, changeFrequency: ChangeFrequency, priority: number];

// lastModified is bumped by hand, and only when the page content really changes.
// Pages marked noindex (privacy, terms) are left out on purpose.
const STATIC_PAGES: StaticPage[] = [
    ['/', '2026-12-25', 'weekly', 1],
    ['/about', '2026-06-24', 'monthly', 0.8],
    ['/services', '2026-06-24', 'monthly', 0.9],
    ['/services/consulting', '2026-12-25', 'monthly', 0.85],
    ['/services/security', '2026-12-25', 'monthly', 0.85],
    ['/services/networking', '2026-12-25', 'monthly', 0.85],
    ['/services/access-control', '2026-12-25', 'monthly', 0.85],
    ['/services/audio-video', '2026-12-25', 'monthly', 0.85],
    ['/services/cyber', '2026-12-25', 'monthly', 0.85],
    ['/blog', '2026-12-25', 'weekly', 0.8],
    ['/testimonials', '2026-06-24', 'monthly', 0.7],
    ['/case-studies', '2026-06-24', 'monthly', 0.85],
    ['/contact', '2026-12-25', 'yearly', 0.6],
    ['/faq', '2026-12-25', 'monthly', 0.6],
    ['/process', '2026-06-24', 'monthly', 0.6],
    ['/guides/knx-vs-control4', '2026-06-24', 'monthly', 0.8],
    ['/accessibility', '2026-12-25', 'yearly', 0.3],
];

const CASE_STUDIES_UPDATED = '2026-06-24';

export default function sitemap(): MetadataRoute.Sitemap {
    const staticEntries = STATIC_PAGES.map(([path, lastModified, changeFrequency, priority]) => ({
        url: canonicalUrl(path),
        lastModified: new Date(lastModified),
        changeFrequency,
        priority,
    }));
    const blogEntries = blogPosts.map((post) => ({
        url: canonicalUrl(`/blog/${post.slug}`),
        lastModified: new Date(post.updated ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));
    const caseStudyEntries = caseStudies.map((study) => ({
        url: canonicalUrl(`/case-studies/${study.slug}`),
        lastModified: new Date(CASE_STUDIES_UPDATED),
        changeFrequency: 'monthly' as const,
        priority: 0.75,
    }));

    return [...staticEntries, ...blogEntries, ...caseStudyEntries];
}
