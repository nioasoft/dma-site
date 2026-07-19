import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { caseStudies, getCategoryLabel, getServiceLabel } from '@/data/caseStudies';
import BackToTop from '@/components/BackToTop';
import { canonicalUrl, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'פרויקטים ותיק עבודות | מתח נמוך ואבטחה באר שבע',
    description: 'סיפורי התקנות אמיתיים: WiFi לבתים גדולים, מצלמות אבטחה לוילות, בית חכם ועוד. פרויקטים בבאר שבע, להבים, עומר ומיתר.',
    path: '/case-studies',
    image: '/pillars-bg.webp',
});

const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "פרויקטים ותיק עבודות של DMA",
    "description": "סיפורי התקנות אמיתיים של מערכות מתח נמוך, אבטחה ותקשורת בבתים פרטיים ועסקים באזור הדרום",
    "numberOfItems": caseStudies.length,
    "itemListElement": caseStudies.map((cs, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
            "@type": "CreativeWork",
            "name": cs.title,
            "description": cs.subtitle,
            "url": canonicalUrl(`/case-studies/${cs.slug}`),
            "locationCreated": {
                "@type": "Place",
                "name": cs.location
            }
        }
    }))
};

const localBusinessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "DMA - Intelligence in Infrastructure",
    "description": "התקנת מערכות מתח נמוך, אבטחה ותשתיות תקשורת באזור באר שבע והנגב",
    "areaServed": [
        { "@type": "City", "name": "באר שבע" },
        { "@type": "City", "name": "להבים" },
        { "@type": "City", "name": "עומר" },
        { "@type": "City", "name": "מיתר" },
        { "@type": "City", "name": "כרמית" }
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "שירותי מתח נמוך",
        "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "התקנת מצלמות אבטחה" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "תשתיות תקשורת" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "בית חכם" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "בקרת כניסה" } }
        ]
    }
};

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'פרויקטים' },
];

export default function CaseStudiesPage() {
    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
            />

            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className={styles.heroTitle}>פרויקטים אמיתיים, תוצאות אמיתיות</h1>
                <p className={styles.heroSubtitle}>
                    גלו כיצד DMA פתרה אתגרים טכנולוגיים מורכבים בבתים ועסקים באזור באר שבע, להבים, עומר ומיתר
                </p>
            </Section>

            {/* Projects Grid */}
            <Section id="projects-grid">
                <div className={styles.grid}>
                    {caseStudies.map((caseStudy, index) => (
                        <Link
                            key={caseStudy.id}
                            href={`/case-studies/${caseStudy.slug}`}
                            className={styles.card}
                        >
                            <div className={styles.cardImage}>
                                <div className={styles.imagePlaceholder}>
                                    <Image
                                        src={caseStudy.image}
                                        alt={caseStudy.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority={index === 0}
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.location}>{caseStudy.location}</span>
                                    <span className={styles.category}>{getCategoryLabel(caseStudy.category)}</span>
                                </div>
                                <h2 className={styles.cardTitle}>{caseStudy.title}</h2>
                                <p className={styles.cardSubtitle}>{caseStudy.subtitle}</p>
                                <div className={styles.tags}>
                                    {caseStudy.services.map((service) => (
                                        <span key={service} className={styles.tag}>
                                            {getServiceLabel(service)}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Section>

            {/* CTA Section */}
            <Section variant="dark" className={styles.ctaSection}>
                <div className={styles.ctaContainer}>
                    <h2 className={styles.ctaTitle}>יש לכם פרויקט דומה?</h2>
                    <p className={styles.ctaText}>
                        נשמח לשמוע על האתגרים שלכם ולהציע פתרון מותאם.
                        הייעוץ הראשוני ללא עלות וללא התחייבות.
                    </p>
                    <div className={styles.ctaButtons}>
                        <Link href="/contact" className={styles.ctaPrimary}>
                            צרו קשר לייעוץ חינם
                        </Link>
                        <Link href="/process" className={styles.ctaSecondary}>
                            איך אנחנו עובדים
                        </Link>
                    </div>
                </div>
            </Section>

            {/* Areas We Serve */}
            <Section>
                <div className={styles.areasSection}>
                    <h2 className={styles.areasTitle}>אזורי שירות</h2>
                    <p className={styles.areasText}>
                        אנחנו מתמחים בהתקנות מתח נמוך, אבטחה ותשתיות תקשורת באזור הדרום:
                    </p>
                    <div className={styles.areasTags}>
                        <span>באר שבע</span>
                        <span>שכונת כלניות</span>
                        <span>שכונת רמות</span>
                        <span>להבים</span>
                        <span>עומר</span>
                        <span>מיתר</span>
                        <span>כרמית</span>
                        <span>אופקים</span>
                        <span>נתיבות</span>
                        <span>שדרות</span>
                    </div>
                </div>
            </Section>

            <BackToTop />
        </main>
    );
}
