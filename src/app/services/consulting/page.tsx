import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import QuickAnswer from '@/components/QuickAnswer';
import ServiceExtras from '@/components/ServiceExtras';
import { serviceContent } from '@/data/serviceContent';
import { servicesSeo } from '@/data/services';
import { createPageMetadata, createServiceSchema } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../service-page.module.css';

export const metadata = createPageMetadata(servicesSeo.consulting);

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'שירותים', href: '/services' },
    { label: 'ייעוץ ותכנון' }
];

export default function Consulting() {
    return (
        <main>
            <JsonLd data={createServiceSchema(servicesSeo.consulting)} />
            <Section variant="hero" className={styles.hero}>
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className={styles.heroTitle}>ייעוץ ותכנון מערכות מתח נמוך</h1>
                <p className={styles.heroSubtitle}>
                    התכנון הנכון בהתחלה חוסך כאבי ראש בהמשך. אנחנו מתכננים - אתם נהנים.
                </p>
            </Section>

            <Section className={styles.contentSection}>
                <div className={styles.container}>
                    <QuickAnswer text={serviceContent.consulting.summary} />

                    <Image
                        src="/images/services/consulting/planning.webp"
                        alt="תוכנית בית עם סימון תוואי כבלים צבעוני אל ארון התקשורת"
                        width={1260}
                        height={540}
                        className={styles.sectionImage}
                        priority
                    />

                    <h2>למה תכנון מקצועי חיוני?</h2>
                    <p>
                        מערכות מתח נמוך דורשות תכנון מוקדם - הרבה לפני שמתחילים לבנות.
                        שגיאות בשלב התכנון גוררות עלויות כפולות ומשולשות בהמשך:
                        פריצת קירות, החלפת כבלים, וציוד שלא מתאים.
                    </p>

                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <h3>סקר צרכים</h3>
                            <ul>
                                <li>פגישת היכרות להבנת הצרכים והעדפות</li>
                                <li>ניתוח שטח וזיהוי אתגרים פוטנציאליים</li>
                                <li>הגדרת סדרי עדיפויות ותקציב</li>
                                <li>המלצה על פתרונות מותאמים</li>
                            </ul>
                        </div>
                        <div className={styles.card}>
                            <h3>תכנון הנדסי</h3>
                            <ul>
                                <li>שרטוטי CAD מפורטים לקבלן החשמל</li>
                                <li>מיקום מדויק של כל נקודה ושקע</li>
                                <li>תכנון נתיבי כבלים ותעלות</li>
                                <li>מפרט טכני מלא</li>
                            </ul>
                        </div>
                        <div className={styles.card}>
                            <h3>תיאום עם גורמים</h3>
                            <ul>
                                <li>עבודה צמודה עם האדריכל והמעצב</li>
                                <li>תיאום עם קבלן החשמל והבנייה</li>
                                <li>פגישות באתר בשלבים קריטיים</li>
                                <li>בקרת איכות שוטפת</li>
                            </ul>
                        </div>
                        <div className={styles.card}>
                            <h3>ליווי פרויקט</h3>
                            <ul>
                                <li>פיקוח על ביצוע התשתיות</li>
                                <li>בדיקות ביניים לאורך הדרך</li>
                                <li>תיעוד מלא של כל המערכות</li>
                                <li>מסירה מסודרת עם הדרכה</li>
                            </ul>
                        </div>
                    </div>

                    <h2>תחומי התמחות</h2>
                    <ul className={styles.brandsList}>
                        <li><strong>תקשורת</strong> - רשתות WiFi, סיבים אופטיים, כבילה מובנית</li>
                        <li><strong>אבטחה</strong> - מצלמות, אזעקות, אבטחה היקפית</li>
                        <li><strong>בקרת כניסה</strong> - אינטרקום, מנעולים חכמים, זיהוי פנים</li>
                        <li><strong>אודיו-וידאו</strong> - רמקולים נסתרים, קולנוע ביתי, חדרי ישיבות</li>
                        <li><strong>חשמל חכם</strong> - תאורה, וילונות, מזגנים</li>
                    </ul>

                    <h2>למה DMA?</h2>
                    <ul className={styles.whyUsList}>
                        <li>ניסיון של מעל 15 שנה בתכנון מערכות מתח נמוך</li>
                        <li>תכנון מותאם אישית - לא &quot;פתרון מדף&quot;</li>
                        <li>עבודה עם האדריכלים והמעצבים המובילים בישראל</li>
                        <li>ליווי צמוד מהתכנון ועד המסירה</li>
                    </ul>

                    <div className={styles.guideLink}>
                        <p>רוצים לראות דוגמאות?</p>
                        <Link href="/case-studies">
                            ← צפו בפרויקטים שביצענו
                        </Link>
                    </div>

                    <ServiceExtras content={serviceContent.consulting} />
                </div>
            </Section>
        </main>
    );
}
