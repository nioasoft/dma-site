import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import styles from './page.module.css';
import ContactForm from '@/components/ContactForm';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'צור קשר | ייעוץ חינם למתח נמוך ואבטחה',
    description: 'צרו קשר עם DMA לתיאום פגישת ייעוץ. אנחנו כאן כדי לתכנן את מערכת המתח הנמוך הבאה שלכם.',
    path: '/contact',
});

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'צור קשר' },
];

export default function Contact() {
    return (
        <main>
            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <span className="kicker" lang="en" dir="ltr">Let&apos;s Talk Security</span>
                <h1 className={styles.heroTitle}>צור קשר לייעוץ במתח נמוך ואבטחה</h1>
                <p className={styles.heroSubtitle}>
                    מוכנים לשדרג את השקט הנפשי שלכם? השאירו פרטים ונחזור אליכם לתיאום פגישת ייעוץ.
                </p>
            </Section>

            <Section className={styles.formSection}>
                <div className={styles.container}>
                    <div className={styles.infoSide}>
                        <h2>למה לבחור ב-DMA?</h2>

                        <div className={styles.statsRow}>
                            <div className={styles.statBox}>
                                <span className={styles.statNum}>15+</span>
                                <span className={styles.statLabel}>שנות ניסיון</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNum}>500+</span>
                                <span className={styles.statLabel}>פרויקטים</span>
                            </div>
                        </div>

                        <div className={styles.coverageSection}>
                            <h3>פריסה ארצית מלאה</h3>
                            <p>מהגליל ועד אילת - אנחנו מגיעים לכל מקום בישראל. פרויקטים בהרצליה פיתוח, קיסריה, סביון, ובכל רחבי הארץ.</p>
                        </div>

                        <div className={styles.contactInfo}>
                            <div className={styles.infoItem}>
                                <span className={styles.icon} aria-hidden="true">📞</span>
                                <a href="tel:+972506883162" dir="ltr">050-688-3162</a>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.icon} aria-hidden="true">📧</span>
                                <a href="mailto:moshe@dma247.net" dir="ltr">moshe@dma247.net</a>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.icon} aria-hidden="true">📍</span>
                                <p>באר שבע</p>
                            </div>
                        </div>

                        <div className={styles.note}>
                            <p>✓ פגישת ייעוץ ראשונית ללא עלות</p>
                            <p>✓ דיסקרטיות מוחלטת מובטחת</p>
                            <p>✓ זמינות לפרויקטים דחופים</p>
                        </div>
                    </div>

                    <ContactForm />
                </div>
            </Section>
        </main>
    );
}
