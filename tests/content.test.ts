import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { blogPosts, getRelatedPosts } from '@/data/blogPosts';
import { caseStudies } from '@/data/caseStudies';
import { faqCategories } from '@/data/faq';
import { serviceContent } from '@/data/serviceContent';
import { servicesSeo } from '@/data/services';
import { createFaqSchema, ogImageDimensions } from '@/lib/seo';
import sitemap from '@/app/sitemap';
import { GET } from '@/app/llms.txt/route';

const root = path.resolve(__dirname, '..');
const postSlugs = blogPosts.map((post) => post.slug);
const studySlugs = caseStudies.map((study) => study.slug);

function routeExists(href: string): boolean {
    const [, section, slug] = href.split('/');
    if (section === 'blog' && slug) return postSlugs.includes(slug);
    if (section === 'case-studies' && slug) return studySlugs.includes(slug);
    return existsSync(path.join(root, 'src/app', href, 'page.tsx'));
}

describe('blog posts', () => {
    it('has unique slugs and ids, newest first', () => {
        expect(new Set(postSlugs).size).toBe(postSlugs.length);
        expect(new Set(blogPosts.map((post) => post.id)).size).toBe(blogPosts.length);
        const dates = blogPosts.map((post) => post.date);
        expect(dates).toEqual([...dates].sort().reverse());
    });

    it.each(blogPosts)('$slug links only to pages and images that exist', (post) => {
        const hrefs = [...post.content.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]);
        const links = [...hrefs, ...(post.relatedServices ?? []).map((service) => service.url)];
        expect(links.filter((href) => !routeExists(href))).toEqual([]);
        expect(existsSync(path.join(root, 'public', post.image))).toBe(true);
    });

    it.each(blogPosts)('$slug has substantial content, a summary and a FAQ', (post) => {
        const faqText = (post.faq ?? []).map((item) => `${item.question} ${item.answer}`).join(' ');
        const visibleText = `${post.summary} ${post.content.replace(/<[^>]+>/g, ' ')} ${faqText}`;
        const words = visibleText.trim().split(/\s+/).length;
        expect(words).toBeGreaterThan(380);
        expect(post.summary.length).toBeGreaterThan(80);
        expect(post.faq?.length).toBeGreaterThanOrEqual(2);
        expect(getRelatedPosts(post)).toHaveLength(3);
    });
});

describe('service pages', () => {
    it.each(Object.entries(serviceContent))('%s references existing projects and posts', (_key, content) => {
        expect(content.caseStudySlugs.filter((slug) => !studySlugs.includes(slug))).toEqual([]);
        expect(content.postSlugs.filter((slug) => !postSlugs.includes(slug))).toEqual([]);
    });
});

describe('structured data and discovery files', () => {
    it('declares the real size of every social image', async () => {
        const images = [
            ...blogPosts.map((post) => post.image),
            ...caseStudies.map((study) => study.image),
            ...Object.values(servicesSeo).map((service) => service.image),
        ];
        for (const image of new Set(images)) {
            const { width, height } = await sharp(path.join(root, 'public', image)).metadata();
            expect({ image, ...ogImageDimensions(image) }).toEqual({ image, width, height });
        }
    });

    it('builds FAQ schema from the visible questions', () => {
        const items = faqCategories.flatMap((category) => category.items);
        expect(createFaqSchema(items).mainEntity.map((entry) => entry.name)).toEqual(items.map((item) => item.question));
    });

    it('lists every post in the sitemap and leaves noindex pages out', () => {
        const urls = sitemap().map((entry) => new URL(entry.url).pathname);
        expect(postSlugs.every((slug) => urls.includes(`/blog/${slug}`))).toBe(true);
        expect(urls).not.toContain('/privacy');
        expect(urls).not.toContain('/terms');
        expect(urls.filter((url) => url !== '/' && !routeExists(url))).toEqual([]);
    });

    it('keeps the low-voltage network cable out of the electrical conduit in the Mitar project', () => {
        const mitar = caseStudies.find((study) => study.slug === 'wifi-retrofit-mitar');
        expect(mitar?.solution).toContain('צינור קוברה ריק');
        expect(mitar?.solution).not.toContain('תעלת החשמל');
    });

    it('lists every post in llms.txt', async () => {
        const text = await GET().text();
        expect(postSlugs.filter((slug) => !text.includes(`/blog/${slug})`))).toEqual([]);
    });
});
