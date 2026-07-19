import Breadcrumbs from '@/components/Breadcrumbs';
import styles from './page.module.css';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'תנאי שימוש',
    description: 'תנאי השימוש באתר DMA - זכויות יוצרים, אחריות, שימוש בתכנים ויצירת קשר.',
    path: '/terms',
    noindex: true,
});

const breadcrumbItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'תנאי שימוש' },
];

export default function TermsOfService() {
    return (
        <main className={styles.container}>
            <Breadcrumbs items={breadcrumbItems} />
            <h1 className={styles.title}>תנאי שימוש</h1>

            <div className={styles.section}>
                <h2>1. כללי</h2>
                <p>
                    האתר בבעלות ומנוהל על ידי חברת DMA ("החברה"). השימוש באתר ובתכנים המוצגים בו כפוף לתנאי השימוש המפורטים להלן. אנא קרא תנאים אלה בעיון, שכן השימוש באתר מעיד על הסכמתך להם.
                </p>
            </div>

            <div className={styles.section}>
                <h2>2. קניין רוחני</h2>
                <p>
                    כל זכויות היוצרים והקניין הרוחני באתר, לרבות בשם וסימני המסחר, בעיצוב האתר, בתכנים המתפרסמים בו על-ידי החברה ובכל תוכנה, יישום, קוד מחשב, קובץ גרפי, טקסט וכל חומר אחר הכלול בו - הינן של החברה בלבד. אין להעתיק, להפיץ, להציג בפומבי או למסור לצד שלישי כל חלק מן הנ"ל בלא קבלת הסכמתה של החברה בכתב ומראש.
                </p>
            </div>

            <div className={styles.section}>
                <h2>3. אחריות</h2>
                <p>
                    התכנים באתר ניתנים לשימוש כמות שהם (AS IS). לא תהיה למשתמש כל טענה, תביעה או דרישה כלפי החברה בגין תכונות השימוש, המגבלות או התגובה שיעורר הפרסום באתר. השימוש בתכנים המוצגים באתר יעשה על אחריותו הבלעדית והמלאה של המשתמש.
                </p>
            </div>

            <div className={styles.section}>
                <h2>4. שינויים באתר</h2>
                <p>
                    החברה תוכל לשנות מעת לעת את מבנה האתר, מראהו ועיצובו, את היקף וזמינות השירותים בו, ותהיה רשאית לגבות תשלום בעד תכנים ושירותים כאלה או אחרים לפי החלטתה, ותהיה רשאית לשנות כל היבט אחר הכרוך באתר - והכל, בלא צורך להודיע על כך מראש.
                </p>
            </div>

            <div className={styles.section}>
                <h2>5. דין וסמכות שיפוט</h2>
                <p>
                    על השימוש באתר יחולו אך ורק דיני מדינת ישראל. מקום השיפוט הבלעדי בגין כל דבר ועניין הנובע מהסכם זה או מהאתר הינו בבתי המשפט המוסמכים במחוז תל-אביב.
                </p>
            </div>

            <div className={styles.lastUpdated}>
                עודכן לאחרונה: נובמבר 2025
            </div>
        </main>
    );
}
