import styles from './QuickAnswer.module.css';

/** Short direct answer at the top of a page, readable (and quotable) on its own. */
export default function QuickAnswer({ text }: { text: string }) {
    return (
        <aside className={styles.box} aria-label="בקצרה">
            <strong className={styles.label}>בקצרה</strong>
            <p className={styles.text}>{text}</p>
        </aside>
    );
}
