export type FilterOption = { key: string; label: string; count: number };

/** Filter buttons for a list: every key that at least `minimum` items share, most common first. */
export function buildFilterOptions<T>(items: T[], keysOf: (item: T) => string[], labelOf: (key: string) => string, minimum = 2): FilterOption[] {
    const counts = new Map<string, number>();
    items.flatMap((item) => [...new Set(keysOf(item))]).forEach((key) => counts.set(key, (counts.get(key) ?? 0) + 1));
    return [...counts]
        .filter(([, count]) => count >= minimum)
        .sort((a, b) => b[1] - a[1])
        .map(([key, count]) => ({ key, label: labelOf(key), count }));
}
