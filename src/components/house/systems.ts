export type SystemId = 'consulting' | 'networking' | 'security' | 'accessControl' | 'audioVideo' | 'cyber';

export type HouseSystem = { id: SystemId; title: string; note: string; href: string };

/** The order in which the house lights up. */
export const houseSystems: HouseSystem[] = [
    { id: 'consulting', title: 'ייעוץ ותכנון', note: 'לפני היציקה קובעים איפה עובר כל צינור ואיפה יושב ארון התקשורת.', href: '/services/consulting' },
    { id: 'networking', title: 'תשתיות תקשורת', note: 'כבל לכל נקודת גישה, ו-WiFi שמגיע גם לממ״ד ולחצר.', href: '/services/networking' },
    { id: 'security', title: 'אבטחה ומיגון', note: 'מצלמות שמזהות אדם כשהוא עוד בחצר, ומגיבות מיד.', href: '/services/security' },
    { id: 'accessControl', title: 'בקרת כניסה', note: 'שער, דלת ואינטרקום שנפתחים מהטלפון או בזיהוי פנים.', href: '/services/access-control' },
    { id: 'audioVideo', title: 'אודיו וידאו', note: 'רמקולים בתוך התקרה, ומוזיקה אחרת בכל חדר.', href: '/services/audio-video' },
    { id: 'cyber', title: 'סייבר ופרטיות', note: 'רשת נפרדת למצלמות ולמכשירים, וחומת אש סביב הכול.', href: '/services/cyber' },
];

export type Levels = Record<SystemId, number>;

const LIT_BEFORE = 0.3;

/** Brightness per system: the current one is full, the ones already passed stay dim. */
export function targetLevels(active: SystemId | 'all'): Levels {
    const current = houseSystems.findIndex((system) => system.id === active);
    const entries = houseSystems.map((system, index) => {
        if (active === 'all') return [system.id, 0.8];
        if (index === current) return [system.id, 1];
        return [system.id, index < current ? LIT_BEFORE : 0];
    });
    return Object.fromEntries(entries) as Levels;
}

/** Which system a scroll position (0 to 1) falls on. */
export function systemAtProgress(progress: number): number {
    const index = Math.floor(progress * houseSystems.length);
    return Math.min(houseSystems.length - 1, Math.max(0, index));
}
