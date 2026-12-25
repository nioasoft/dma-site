import { blogPosts } from '@/data/blogPosts';
import { caseStudies } from '@/data/caseStudies';
import { serviceContent } from '@/data/serviceContent';
import { servicesSeo } from '@/data/services';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const link = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;

function buildLlmsTxt(): string {
    const services = (Object.keys(servicesSeo) as (keyof typeof servicesSeo)[]).map((key) =>
        link(servicesSeo[key].name, servicesSeo[key].path, serviceContent[key].summary)
    );

    return [
        '# DMA',
        '',
        '> DMA מתכננת ומתקינה מערכות מתח נמוך בישראל: רשתות תקשורת ו-WiFi, מצלמות ואבטחה, בקרת כניסה, אודיו-וידאו וסייבר, לבתים פרטיים ולעסקים. המייסד: דוד משה אביטבול. יושבת בבאר שבע, שירות בפריסה ארצית.',
        '',
        'שפת האתר: עברית. יצירת קשר: moshe@dma247.net, 050-688-3162.',
        '',
        '## שירותים',
        ...services,
        '',
        '## מדריכים ומאמרים',
        link('KNX מול Control4', '/guides/knx-vs-control4', 'השוואה בין שתי מערכות הבית החכם.'),
        ...blogPosts.map((post) => link(post.title, `/blog/${post.slug}`, post.summary)),
        '',
        '## פרויקטים',
        ...caseStudies.map((study) => link(study.title, `/case-studies/${study.slug}`, `${study.subtitle} (${study.location})`)),
        '',
        '## מידע נוסף',
        link('שאלות נפוצות', '/faq', 'תהליך העבודה, טכנולוגיה, אבטחה ושירות.'),
        link('תהליך העבודה', '/process', 'השלבים מפגישת ההיכרות ועד התמיכה השוטפת.'),
        link('אודות', '/about', 'מי עומד מאחורי DMA.'),
        link('צור קשר', '/contact', 'תיאום פגישת ייעוץ.'),
        '',
    ].join('\n');
}

export function GET() {
    return new Response(buildLlmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
