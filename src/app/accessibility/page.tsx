import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { createPageMetadata } from '@/lib/seo';
import styles from '../privacy/page.module.css';

export const metadata = createPageMetadata({
    title: 'הצהרת נגישות',
    description: 'הצהרת הנגישות של אתר DMA: מה הונגש, אילו מגבלות עדיין קיימות ואיך פונים אלינו בנושא נגישות.',
    path: '/accessibility',
});

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'הצהרת נגישות' },
];

export default function AccessibilityStatement() {
    return (
        <main className={styles.container}>
            <Breadcrumbs items={breadcrumbItems} />
            <h1 className={styles.title}>הצהרת נגישות</h1>

            <div className={styles.section}>
                <h2>המחויבות שלנו</h2>
                <p>אנחנו רוצים שכל אחד יוכל לקרוא את האתר ולפנות אלינו, גם מי שגולש עם קורא מסך, בלי עכבר או בהגדלה. אנחנו עובדים לפי הנחיות התקן הישראלי ת&quot;י 5568, שמבוסס על WCAG ברמה AA.</p>
            </div>

            <div className={styles.section}>
                <h2>מה הונגש באתר</h2>
                <ul>
                    <li>ניווט מלא במקלדת, עם סימון ברור של הרכיב הפעיל.</li>
                    <li>קישור &quot;דלג לתוכן הראשי&quot; בתחילת כל עמוד.</li>
                    <li>הגדרת שפה וכיוון קריאה בעברית, וכותרות במבנה היררכי.</li>
                    <li>תיאור טקסטואלי לתמונות ותוויות לשדות הטופס.</li>
                    <li>הודעות שגיאה בעברית שמוקראות בקורא מסך.</li>
                    <li>ביטול אנימציות למי שהגדיר הפחתת תנועה במכשיר.</li>
                </ul>
            </div>

            <div className={styles.section}>
                <h2>מגבלות ידועות</h2>
                <p>האתר עוד לא עבר בדיקה של מורשה נגישות שירות. ייתכן שיש בו רכיבים שלא הונגשו במלואם. קישורים לאתרים חיצוניים, כמו אתרי יצרנים וכתבות, אינם בשליטתנו.</p>
            </div>

            <div className={styles.section}>
                <h2>נתקלתם בבעיה? ספרו לנו</h2>
                <p>
                    איש הקשר לנושאי נגישות הוא דוד משה אביטבול. אפשר לכתוב ל-<a href="mailto:moshe@dma247.net">moshe@dma247.net</a>, לשלוח <a href="https://wa.me/972506883162" target="_blank" rel="noopener noreferrer">הודעת וואטסאפ</a> או להשתמש ב<Link href="/contact">טופס יצירת הקשר</Link>. כדאי לציין את כתובת העמוד, מה ניסיתם לעשות ובאיזה דפדפן או טכנולוגיה מסייעת השתמשתם.
                </p>
            </div>

            <div className={styles.lastUpdated}>עודכן לאחרונה: דצמבר 2026</div>
        </main>
    );
}
