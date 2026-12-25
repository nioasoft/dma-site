export type Heading = { id: string; text: string };

const stripTags = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** Gives every h2 in an article an id, and lists them for the table of contents. */
export function withHeadingIds(html: string): { html: string; headings: Heading[] } {
    const headings: Heading[] = [];
    const output = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
        const id = `section-${headings.length + 1}`;
        headings.push({ id, text: stripTags(inner) });
        return `<h2 id="${id}">${inner}</h2>`;
    });
    return { html: output, headings };
}

const WORDS_PER_MINUTE = 200;

export function readingMinutes(html: string): number {
    return Math.max(1, Math.round(stripTags(html).split(' ').length / WORDS_PER_MINUTE));
}
