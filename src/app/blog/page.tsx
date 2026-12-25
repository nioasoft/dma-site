import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import styles from './page.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';
import FilterGrid from '@/components/FilterGrid';
import { buildFilterOptions } from '@/lib/filters';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'מרכז הידע | מתח נמוך, אבטחה ותקשורת',
    description: 'מאמרים, מדריכים וחידושים מעולם המתח הנמוך, האבטחה והתקשורת.',
    path: '/blog',
});

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'מרכז הידע' },
];

export default function Blog() {
    return (
        <main>
            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <span className="kicker" lang="en" dir="ltr">Intelligence Center</span>
                <h1 className={styles.heroTitle}>מרכז הידע של DMA: מתח נמוך, אבטחה ותקשורת</h1>
                <p className={styles.heroSubtitle}>
                    תובנות, חידושים ומדריכים מעולם המתח הנמוך, האבטחה והתקשורת.
                </p>
            </Section>

            <Section>
                <FilterGrid
                    label="סינון מאמרים לפי נושא"
                    options={buildFilterOptions(blogPosts, (post) => [post.category], (category) => category)}
                    className={styles.grid}
                    items={blogPosts.map((post) => ({
                        id: post.id,
                        keys: [post.category],
                        node: (
                        <Link href={`/blog/${post.slug}`} className={styles.card} data-tilt>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={post.image}
                                    alt={post.imageAlt ?? `${post.title} - מאמר בנושא ${post.category} מאת DMA`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className={styles.image}
                                />
                                <span className={styles.category}>{post.category}</span>
                            </div>
                            <div className={styles.content}>
                                <h2 className={styles.title}>{post.title}</h2>
                                <p className={styles.excerpt}>{post.excerpt}</p>
                                <span className={styles.readMore}>← קרא עוד</span>
                            </div>
                        </Link>
                        ),
                    }))}
                />
            </Section>
        </main>
    );
}
