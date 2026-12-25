import JsonLd from './JsonLd';
import styles from './FaqList.module.css';
import type { FaqItem } from '@/data/posts/types';
import { createFaqSchema } from '@/lib/seo';

/** Visible questions plus matching FAQPage structured data, from one source. */
export default function FaqList({ items, title = 'שאלות נפוצות' }: { items: FaqItem[]; title?: string }) {
    return (
        <div className={styles.wrapper}>
            <JsonLd data={createFaqSchema(items)} />
            <h2>{title}</h2>
            {items.map((item) => (
                <div key={item.question} className={styles.item}>
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                </div>
            ))}
        </div>
    );
}
