import type { BlogPost } from './posts/types';
import { post as aestheticsFirst } from './posts/aesthetics-first';
import { post as analyticsVsRecording } from './posts/analytics-vs-recording';
import { post as biometrics } from './posts/biometrics-2025';
import { post as energySaving } from './posts/energy-saving-smart-home';
import { post as industrialIot } from './posts/industrial-iot';
import { post as intercomUpgrade } from './posts/intercom-upgrade';
import { post as invisibleAudio } from './posts/invisible-audio';
import { post as invisibleBackbone } from './posts/invisible-backbone-luxury';
import { post as killingDeadZones } from './posts/killing-dead-zones';
import { post as lowVoltageCost } from './posts/low-voltage-cost-israel';
import { post as outdoorEntertainment } from './posts/outdoor-entertainment';
import { post as camerasPrivacy } from './posts/security-cameras-neighbors-privacy';
import { post as serverRoom } from './posts/server-room-essentials';
import { post as shellChecklist } from './posts/shell-stage-low-voltage-checklist';
import { post as slaImportance } from './posts/sla-importance';
import { post as wifi7 } from './posts/wifi-7-home';

export type { BlogPost };

/** All articles, newest first. Posts sharing a date keep the order listed here. */
export const blogPosts: BlogPost[] = [
    lowVoltageCost,
    shellChecklist,
    camerasPrivacy,
    wifi7,
    invisibleBackbone,
    analyticsVsRecording,
    invisibleAudio,
    biometrics,
    killingDeadZones,
    industrialIot,
    slaImportance,
    aestheticsFirst,
    serverRoom,
    outdoorEntertainment,
    intercomUpgrade,
    energySaving,
].sort((a, b) => b.date.localeCompare(a.date));

/** Up to `limit` other posts, ranked by shared category and tags. */
export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
    const score = (other: BlogPost) =>
        (other.category === post.category ? 2 : 0) + other.tags.filter((tag) => post.tags.includes(tag)).length;

    return blogPosts
        .filter((other) => other.slug !== post.slug)
        .sort((a, b) => score(b) - score(a))
        .slice(0, limit);
}
