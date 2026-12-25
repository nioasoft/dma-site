import Link from 'next/link';
import FaqList from './FaqList';
import styles from './ServiceExtras.module.css';
import { blogPosts } from '@/data/blogPosts';
import { caseStudies } from '@/data/caseStudies';
import type { ServiceContent } from '@/data/serviceContent';

type RelatedItem = { href: string; title: string; note: string };

function RelatedColumn({ heading, items }: { heading: string; items: RelatedItem[] }) {
    return (
        <div className={styles.column}>
            <h2>{heading}</h2>
            <ul>
                {items.map((item) => (
                    <li key={item.href}>
                        <Link href={item.href}>{item.title}</Link>
                        <span>{item.note}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** FAQ, related projects and related articles shown at the end of every service page. */
export default function ServiceExtras({ content }: { content: ServiceContent }) {
    const projects = content.caseStudySlugs
        .map((slug) => caseStudies.find((study) => study.slug === slug))
        .filter((study) => study !== undefined)
        .map((study) => ({ href: `/case-studies/${study.slug}`, title: study.title, note: study.location }));
    const articles = content.postSlugs
        .map((slug) => blogPosts.find((post) => post.slug === slug))
        .filter((post) => post !== undefined)
        .map((post) => ({ href: `/blog/${post.slug}`, title: post.title, note: post.category }));

    return (
        <div className={styles.extras}>
            <FaqList items={content.faq} />
            <div className={styles.related}>
                <RelatedColumn heading="פרויקטים מהשטח" items={projects} />
                <RelatedColumn heading="להעמקה" items={articles} />
            </div>
            {content.ctaLabel && (
                <div className={styles.cta}>
                    <Link href="/contact">{content.ctaLabel}</Link>
                </div>
            )}
        </div>
    );
}
