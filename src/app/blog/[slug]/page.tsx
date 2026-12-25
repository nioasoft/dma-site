import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, getRelatedPosts } from '@/data/blogPosts';
import FaqList from '@/components/FaqList';
import QuickAnswer from '@/components/QuickAnswer';
import { readingMinutes, withHeadingIds } from '@/lib/article';
import { formatHebrewDate } from '@/lib/dates';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import styles from './page.module.css';
import { Metadata } from 'next';
import { createArticleSchema, createPageMetadata } from '@/lib/seo';

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return {
            title: 'המאמר לא נמצא',
            description: 'המאמר שחיפשתם אינו קיים. עיינו בשאר המאמרים בבלוג של DMA.',
            robots: { index: false, follow: true },
        };
    }

    const baseMetadata = createPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/blog/${post.slug}`,
        image: post.image,
        type: 'article',
        keywords: post.tags,
    });

    return {
        ...baseMetadata,
        openGraph: {
            ...baseMetadata.openGraph,
            type: 'article',
            publishedTime: post.date,
            modifiedTime: post.updated ?? post.date,
            authors: [post.author],
            tags: post.tags,
        },
    };
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    const { html, headings } = withHeadingIds(post.content);

    const articleSchema = createArticleSchema({
        title: post.title,
        description: post.excerpt,
        path: `/blog/${post.slug}`,
        image: post.image,
        author: post.author,
        datePublished: post.date,
        dateModified: post.updated,
        keywords: post.tags,
        articleSection: post.category,
    });

    const breadcrumbItems = [
        { label: 'דף הבית', href: '/' },
        { label: 'בלוג', href: '/blog' },
        { label: post.title }
    ];

    return (
        <main className={styles.container}>
            <div className={styles.progress} aria-hidden="true" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <div className={styles.heroContent}>
                    <span className={styles.category}>{post.category}</span>
                    <h1 className={styles.title}>{post.title}</h1>
                    <div className={styles.meta}>
                        <time dateTime={post.date}>{formatHebrewDate(post.date)}</time>
                        {post.updated && (
                            <>
                                <span className={styles.separator}>•</span>
                                <span>
                                    עודכן ב-<time dateTime={post.updated}>{formatHebrewDate(post.updated)}</time>
                                </span>
                            </>
                        )}
                        <span className={styles.separator}>•</span>
                        <span>{post.author}</span>
                        <span className={styles.separator}>•</span>
                        <span>{readingMinutes(post.content)} דקות קריאה</span>
                    </div>
                </div>
            </Section>

            <article className={styles.article}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={post.image}
                        alt={post.imageAlt ?? `${post.title} - תמונה ראשית למאמר בנושא ${post.category}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                        className={styles.image}
                        priority
                    />
                </div>

                <QuickAnswer text={post.summary} />

                {headings.length > 2 && (
                    <nav className={styles.toc} aria-label="תוכן המאמר">
                        <strong>במאמר הזה</strong>
                        <ul>
                            {headings.map((heading) => (
                                <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>
                            ))}
                        </ul>
                    </nav>
                )}

                <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{ __html: html }}
                />

                {post.faq && <FaqList items={post.faq} title="שאלות שחוזרות" />}

                <div className={styles.tags}>
                    {post.tags.map(tag => (
                        <span key={tag} className={styles.tag}>#{tag}</span>
                    ))}
                </div>

                {post.relatedServices && (
                    <div className={styles.relatedServices}>
                        <h2>שירותים קשורים:</h2>
                        <div className={styles.relatedLinks}>
                            {post.relatedServices.map((service, index) => (
                                <Link key={index} href={service.url} className={styles.relatedLink}>
                                    {service.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                <div className={styles.relatedPosts}>
                    <h2>מאמרים נוספים שיעניינו אתכם</h2>
                    <div className={styles.relatedPostsGrid}>
                        {getRelatedPosts(post).map(relatedPost => (
                                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className={styles.relatedPostCard} data-tilt>
                                    <Image
                                        src={relatedPost.image}
                                        alt={`${relatedPost.title} - מאמר קשור בנושא ${relatedPost.category}`}
                                        width={300}
                                        height={180}
                                        className={styles.relatedPostImage}
                                    />
                                    <div className={styles.relatedPostContent}>
                                        <span className={styles.relatedPostCategory}>{relatedPost.category}</span>
                                        <h3>{relatedPost.title}</h3>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>

                <div className={styles.navigation}>
                    <Link href="/blog" className={styles.backButton}>
                        חזרה לבלוג →
                    </Link>
                    <Link href="/contact" className={styles.contactButton}>
                        התייעץ עם דוד משה על הנושא
                    </Link>
                </div>
            </article>
        </main>
    );
}
