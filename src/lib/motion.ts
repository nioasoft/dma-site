import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'dma-motion';
const CHANGE_EVENT = 'dma:motion-change';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/** The device setting always wins; the site's own button can only stop more. */
export function resolveMotion(prefersReduced: boolean, stored: string | null): boolean {
    return !prefersReduced && stored !== 'off';
}

function readStored(): string | null {
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch {
        return null; // Storage can be blocked; motion then follows the device.
    }
}

const prefersReduced = () => window.matchMedia(REDUCED_QUERY).matches;

function subscribe(onChange: () => void) {
    const query = window.matchMedia(REDUCED_QUERY);
    query.addEventListener('change', onChange);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => {
        query.removeEventListener('change', onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
}

export function useMotionEnabled(): boolean {
    return useSyncExternalStore(subscribe, () => resolveMotion(prefersReduced(), readStored()), () => true);
}

export function useDevicePrefersReduced(): boolean {
    return useSyncExternalStore(subscribe, prefersReduced, () => false);
}

export function setMotionEnabled(enabled: boolean) {
    try {
        window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
        console.warn('Motion preference could not be saved');
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
}
