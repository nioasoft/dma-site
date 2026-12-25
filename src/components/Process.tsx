import Section from './Section';
import styles from './Process.module.css';

const steps = [
    {
        number: '01',
        title: 'הקשבה ותכנון',
        titleEn: 'Discovery & Design',
        description: 'אנחנו מתחילים בהקשבה. מבינים את הצרכים, את החלומות ואת האילוצים האדריכליים. לאחר מכן, אנחנו מתכננים את התשתית הנסתרת שתחזיק את הבית בחיים.'
    },
    {
        number: '02',
        title: 'פריסת תשתיות',
        titleEn: 'Infrastructure Deployment',
        description: 'בשלב השלד, אנחנו פורסים את "העורקים והורידים" של הבית. צנרת רחבה, כבילה איכותית וסיבים אופטיים. הכל מסומן, מתועד ומבוצע ברמת דיוק כירורגית.'
    },
    {
        number: '03',
        title: 'חיבור המערכות',
        titleEn: 'System Integration',
        description: 'כשהבית מוכן, אנחנו מתקינים את "המוח". בקרים, מצלמות, רשת וסאונד. אנחנו מחברים את כל המערכות לממשק אחד פשוט ואינטואיטיבי שכל ילד יכול לתפעל.'
    },
    {
        number: '04',
        title: 'תמיכה ושירות',
        titleEn: 'Support & SLA',
        description: 'המסירה היא רק ההתחלה. אנחנו נשארים בתמונה עם ניטור מרחוק, עדכוני תוכנה וזמינות מלאה לכל שאלה. הבית שלכם בידיים טובות 24/7.'
    }
];

const Process = () => {
    return (
        <Section variant="dark" id="process">
            <div className={styles.header}>
                <span className="kicker" lang="en" dir="ltr">The DMA Methodology</span>
                <h2 className={styles.title}>שיטת העבודה של DMA</h2>
                <p className={styles.subtitle}>תהליך עבודה מובנה שמבטיח שקט נפשי משלב התוכניות ועד למסירת המפתח.</p>
            </div>

            <div className={styles.grid}>
                {steps.map((step, index) => (
                    <div key={index} className={styles.card} data-tilt>
                        <span className={styles.number}>{step.number}</span>
                        <h3 className={styles.cardTitle}>
                            {step.title}
                            <span className={styles.cardTitleEn} lang="en" dir="ltr">{step.titleEn}</span>
                        </h3>
                        <p className={styles.description}>{step.description}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Process;
