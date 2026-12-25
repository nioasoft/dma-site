import { describe, expect, it } from 'vitest';
import { blogPosts } from '@/data/blogPosts';
import { servicesSeo } from '@/data/services';
import { readingMinutes, withHeadingIds } from '@/lib/article';
import { buildFilterOptions } from '@/lib/filters';
import { resolveMotion } from '@/lib/motion';
import { createProjector, pathLength, slicePath } from '@/components/house/camera';
import { conduits, structure } from '@/components/house/geometry';
import { houseSystems, systemAtProgress, targetLevels } from '@/components/house/systems';

describe('motion preference', () => {
    it('is on by default and off when the visitor or the device says so', () => {
        expect(resolveMotion(false, null)).toBe(true);
        expect(resolveMotion(false, 'off')).toBe(false);
        expect(resolveMotion(true, 'on')).toBe(false);
    });
});

describe('house tour', () => {
    it('links every system to its real service page', () => {
        houseSystems.forEach(({ id, href }) => expect(servicesSeo[id].path).toBe(href));
        expect(houseSystems).toHaveLength(Object.keys(servicesSeo).length);
    });

    it('maps scroll progress to a system and clamps outside the section', () => {
        expect([-1, 0, 0.17, 0.5, 1, 2].map(systemAtProgress)).toEqual([0, 0, 1, 3, 5, 5]);
    });

    it('lights the current system, keeps passed ones dim and later ones off', () => {
        const levels = targetLevels('security');
        expect(levels.security).toBe(1);
        expect(levels.networking).toBeGreaterThan(0);
        expect(levels.networking).toBeLessThan(1);
        expect(levels.cyber).toBe(0);
    });

    it('keeps the whole house inside the canvas at any rotation, wide or narrow', () => {
        [[820, 560], [343, 300]].forEach(([width, height]) => {
            for (let yaw = 0; yaw < 6.3; yaw += 0.3) {
                const project = createProjector({ width, height, yaw, pitch: 0.42 });
                [...structure.map(({ points }) => points), ...conduits].flat().map(project).forEach(([x, y]) => {
                    expect(x).toBeGreaterThanOrEqual(0);
                    expect(x).toBeLessThanOrEqual(width);
                    expect(y).toBeGreaterThanOrEqual(0);
                    expect(y).toBeLessThanOrEqual(height);
                });
            }
        });
    });

    it('cuts a cable by distance, across corners', () => {
        const cable = [[0, 0, 0], [2, 0, 0], [2, 2, 0]] as const;
        expect(pathLength([...cable])).toBe(4);
        expect(slicePath([...cable], 1, 3)).toEqual([[1, 0, 0], [2, 0, 0], [2, 1, 0]]);
        expect(slicePath([...cable], 5, 6)).toEqual([]);
    });
});

describe('article helpers', () => {
    it('numbers headings and lists their plain text', () => {
        const { html, headings } = withHeadingIds('<h2>אחת</h2><p>x</p><h2>שתיים <b>ועוד</b></h2>');
        expect(html).toContain('<h2 id="section-2">');
        expect(headings.map(({ text }) => text)).toEqual(['אחת', 'שתיים ועוד']);
    });

    it('works on every real article', () => {
        blogPosts.forEach((post) => {
            const { html, headings } = withHeadingIds(post.content);
            expect(html.match(/<h2/g)?.length ?? 0).toBe(headings.length);
            expect(readingMinutes(post.content)).toBeGreaterThan(0);
        });
    });
});

describe('filter options', () => {
    it('counts each item once per key and drops keys with a single item', () => {
        const items = [['a', 'a', 'b'], ['a'], ['b'], ['c'], ['a']];
        expect(buildFilterOptions(items, (keys) => keys, (key) => key.toUpperCase())).toEqual([
            { key: 'a', label: 'A', count: 3 },
            { key: 'b', label: 'B', count: 2 },
        ]);
    });
});
