'use client';

import { useState, type ReactNode } from 'react';
import type { FilterOption } from '@/lib/filters';
import styles from './FilterGrid.module.css';

type Props = {
    label: string;
    options: FilterOption[];
    items: { id: string; keys: string[]; node: ReactNode }[];
    /** Grid class of the page. */
    className: string;
};

/** A card grid with filter buttons. All cards stay in the HTML, filtering only hides them. */
export default function FilterGrid({ label, options, items, className }: Props) {
    const [selected, setSelected] = useState<string | null>(null);
    const matches = (keys: string[]) => selected === null || keys.includes(selected);
    const visible = items.filter(({ keys }) => matches(keys)).length;
    const all = { key: null, label: 'הכול', count: items.length };

    return (
        <>
            <div className={styles.bar} role="group" aria-label={label}>
                {[all, ...options].map((option) => (
                    <button
                        key={option.key ?? 'all'}
                        type="button"
                        className={styles.option}
                        aria-pressed={selected === option.key}
                        onClick={() => setSelected(option.key)}
                    >
                        {option.label} <span className={styles.count}>{option.count}</span>
                    </button>
                ))}
            </div>
            <p className="visually-hidden" role="status">{selected === null ? '' : `מוצגים ${visible} פריטים`}</p>
            <div className={className}>
                {items.map(({ id, keys, node }) => (
                    <div key={id} className={styles.cell} hidden={!matches(keys)}>
                        {node}
                    </div>
                ))}
            </div>
        </>
    );
}
