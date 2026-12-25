import Section from '@/components/Section';
import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';
import PillarCard from '@/components/PillarCard';
import Process from '@/components/Process';
import HeroBackdrop from '@/components/HeroBackdrop';
import HouseTour from '@/components/house/HouseTour';
import ExpertProfile from '@/components/ExpertProfile';
import LatestInsights from '@/components/LatestInsights';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    // The root layout's title.template does not apply to the root segment's own
    // page, so the brand suffix is spelled out here deliberately.
    title: 'מתח נמוך, אבטחה ותשתיות יוקרה בישראל | DMA',
    description: 'תכנון וביצוע מערכות מתח נמוך, תקשורת ומיגון למגזר העסקי ולבתי יוקרה. DMA מספקת שקט נפשי דרך טכנולוגיה מתקדמת.',
    path: '/',
});

const pillars = [
    {
        number: '01',
        title: 'ארכיטקטורה',
        titleEn: 'Architecture',
        description: "אנחנו לא 'מתקינים'. אנחנו מתכננים. כל פרויקט מתחיל בשרטוט הנדסי מדויק.",
    },
    {
        number: '02',
        title: 'אסתטיקה',
        titleEn: 'Aesthetics',
        description: 'טכנולוגיה צריכה להיות שקופה. אנחנו עובדים צמוד עם האדריכל כדי להעלים את הכבלים.',
    },
    {
        number: '03',
        title: 'אמינות',
        titleEn: 'Reliability',
        description: 'מערכות יציבות שלא דורשות ריסטרט כל שבוע. ציוד ברמה צבאית/תעשייתית בלבד.',
    },
];

export default function Home() {
    return (
        <main className={styles.main}>
            {/* Hero Section */}
            <Section variant="hero" className={styles.hero} id="hero" backdrop={<HeroBackdrop />}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>
                        <Image
                            src="/dma-logo-ltr.webp"
                            alt="DMA"
                            width={400}
                            height={153}
                            priority
                            className={styles.heroLogo}
                        />
                        <br />
                        תשתיות חכמות. שקט נפשי.
                    </h1>
                    <p className={styles.heroSubtitle}>
                        תכנון וביצוע מערכות מתח נמוך, תקשורת ואבטחה לבתי יוקרה ולמגזר העסקי.
                    </p>
                    <div className={styles.heroButtons}>
                        <Link href="/contact" className={styles.primaryButton}>
                            תיאום פגישת ייעוץ
                        </Link>
                        <Link href="/services" className={styles.secondaryButton}>
                            הפתרונות שלנו
                        </Link>
                    </div>
                </div>
            </Section>

            <HouseTour />

            {/* UVP Section */}
            <Section id="vision">
                <h2 className={styles.sectionTitle}>מה אנחנו מציעים</h2>
                <div className={styles.uvpGrid}>
                    <div className={styles.uvpCard} data-tilt>
                        <h3>אבטחה <span className={styles.titleEn} lang="en" dir="ltr">Security</span></h3>
                        <p>מערכות אבטחה היקפיות עם אנליטיקה מתקדמת לזיהוי איומים בזמן אמת.</p>
                    </div>
                    <div className={styles.uvpCard} data-tilt>
                        <h3>תקשורת <span className={styles.titleEn} lang="en" dir="ltr">Communication</span></h3>
                        <p>תשתיות תקשורת ו-WiFi ברמת Enterprise לכיסוי מושלם ומהירות מקסימלית.</p>
                    </div>
                    <div className={styles.uvpCard} data-tilt>
                        <h3>אינטגרציה <span className={styles.titleEn} lang="en" dir="ltr">Integration</span></h3>
                        <p>אינטגרציה מלאה של כל המערכות לממשק שליטה אחד פשוט ואינטואיטיבי.</p>
                    </div>
                </div>

                <div className={styles.targetAudience}>
                    <h2 className={styles.sectionTitle}>למי אנחנו נותנים שירותים?</h2>
                    <div className={styles.audienceGrid}>
                        <div className={styles.audienceCard}>
                            <h3>בעלי בתים פרטיים</h3>
                            <p>בונים בית חדש או משפצים? אנחנו נדאג שהתשתית תהיה מושלמת מהיום הראשון.</p>
                        </div>
                        <div className={styles.audienceCard}>
                            <h3>אדריכלים ומעצבים</h3>
                            <p>שותפים מקצועיים שמכבדים את העיצוב. טכנולוגיה בלתי נראית שמשתלבת בחזון שלכם.</p>
                        </div>
                        <div className={styles.audienceCard}>
                            <h3>עסקים וארגונים</h3>
                            <p>ממשרדים ועד מפעלים - פתרונות תקשורת ואבטחה שגדלים איתכם.</p>
                        </div>
                        <div className={styles.audienceCard}>
                            <h3>לקוחות VIP</h3>
                            <p>דיסקרטיות מוחלטת, זמינות גבוהה, סודיות בכל שלב.</p>
                        </div>
                    </div>
                </div>
            </Section>

            <Process />

            <Section variant="dark" id="pillars">
                <h2 className={styles.sectionTitle}>עמודי התווך שלנו</h2>
                <div className={styles.pillarsGrid}>
                    {pillars.map((pillar) => (
                        <PillarCard key={pillar.number} {...pillar} />
                    ))}
                </div>
            </Section>

            <ExpertProfile />

            <LatestInsights />

            {/* Testimonials Section */}
            <Section id="testimonials">
                <h2 className={styles.sectionTitle}>סיפורי לקוחות</h2>
                <div className={styles.testimonialsGrid}>
                    <div className={styles.testimonialCard} data-tilt>
                        <p className={styles.quote}>"דוד הגיע, לא ניסה למכור לי ציוד, אלא בנה לי 'חגורת הגנה'. הפורץ ברח מייד."</p>
                        <div className={styles.author}>
                            <strong>יורם א.</strong>
                            <span>מושב בצרה</span>
                        </div>
                    </div>
                    <div className={styles.testimonialCard} data-tilt>
                        <p className={styles.quote}>"הם היחידים שאני מרשה להם לקדוח בפרויקטים שלי. רמת גימור שלא רואים בארץ."</p>
                        <div className={styles.author}>
                            <strong>גלית ו.</strong>
                            <span>אדריכלית</span>
                        </div>
                    </div>
                    <div className={styles.testimonialCard} data-tilt>
                        <p className={styles.quote}>"מאז ההתקנה – אפס תקלות. רוחב פס מלא בכל חדר, גם בממ\"ד וגם בבריכה."</p>
                        <div className={styles.author}>
                            <strong>עמית ר.</strong>
                            <span>הרצליה פיתוח</span>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Press / As Featured In */}
            <Section id="press" className={styles.pressSection}>
                <span className={styles.pressKicker}>כתבו עלינו</span>
                <div className={styles.pressGrid}>
                    <a
                        href="https://br7news.co.il/s/6j5"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pressCard}
                        data-tilt
                    >
                        <span className={styles.pressSource}>חדשות באר שבע והנגב</span>
                        <h3 className={styles.pressHeadline}>שילמתם מיליונים על הבית. אז למה אי אפשר לדבר בטלפון בממ"ד?</h3>
                        <p className={styles.pressDeck}>הסיפור על נקודת מתה אחת שאף קבלן לא טרח לספר עליה, ועל למה הראוטר היקר שקניתם לא פותר אותה.</p>
                        <span className={styles.pressLink}>לכתבה המלאה ←</span>
                    </a>
                    <a
                        href="https://build-in.net/dma/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pressCard}
                        data-tilt
                    >
                        <span className={styles.pressSource}>בילדאין · פורטל הבנייה</span>
                        <h3 className={styles.pressHeadline}>התשתית שאי אפשר להוסיף אחר כך: מתח נמוך בזמן הבנייה</h3>
                        <p className={styles.pressDeck}>אזעקה, מצלמות, רשת ובקרה. כולן מתחילות בשלב השלד, הרבה לפני שמישהו חושב עליהן.</p>
                        <span className={styles.pressLink}>לכתבה המלאה ←</span>
                    </a>
                </div>
            </Section>

            {/* CTA Section */}
            <Section variant="dark" className={styles.ctaSection}>
                <div className={styles.ctaContainer}>
                    <h2>מוכנים לשדרג את השקט הנפשי שלכם?</h2>
                    <p>בואו נתכנן את המערכת הבאה שלכם.</p>
                    <Link href="/contact" className={styles.ctaButton}>
                        תיאום פגישת ייעוץ
                    </Link>
                </div>
            </Section>
        </main>
    );
}
