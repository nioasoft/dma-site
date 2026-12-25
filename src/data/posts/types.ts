export type FaqItem = { question: string; answer: string };

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    /** Direct answer shown at the top of the article, written to be quotable on its own. */
    summary: string;
    content: string;
    /** Shown at the end of the article and mirrored in FAQPage structured data. */
    faq?: FaqItem[];
    /** Publish date, YYYY-MM-DD. */
    date: string;
    /** Last substantive content edit, YYYY-MM-DD. */
    updated?: string;
    author: string;
    category: string;
    image: string;
    imageAlt?: string;
    tags: string[];
    relatedServices?: { title: string; url: string }[];
}
