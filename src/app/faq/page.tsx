import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { faqCategories } from '@/data/faq';
import styles from './page.module.css';
import { createFaqSchema, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'שאלות נפוצות | מתח נמוך, אבטחה ותקשורת',
    description: 'תשובות לשאלות נפוצות בנושאי מתח נמוך, אבטחה, תקשורת ותהליך העבודה עם DMA.',
    path: '/faq',
});

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'שאלות נפוצות' },
];

export default function FAQ() {
    return (
        <main>
            <JsonLd data={createFaqSchema(faqCategories.flatMap((category) => category.items))} />
            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className={styles.heroTitle}>שאלות נפוצות על מתח נמוך ואבטחה</h1>
                <p className={styles.heroSubtitle}>
                    כל מה שרציתם לדעת על תהליך העבודה, הטכנולוגיה והשירות שלנו.
                </p>
            </Section>

            <Section className={styles.faqSection}>
                <div className={styles.faqContainer}>
                    {faqCategories.map((category) => (
                        <div key={category.title} className={styles.category}>
                            <h2>{category.title}</h2>
                            {category.items.map((item) => (
                                <div key={item.question} className={styles.question}>
                                    <h3>{item.question}</h3>
                                    <p>{item.answer}</p>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </Section>
        </main>
    );
}
