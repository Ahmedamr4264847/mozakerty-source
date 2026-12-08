// Plays the recorded voice for a word or a passage.
// The clips ship with the page as a few packed .bin files, so nothing depends on
// the phone's own voice and the build stays under its file limit.
// A pack is fetched once and kept; a clip is sliced out of it into a blob URL.

import { INDEX, PACKS } from './audioPacks';

const urls = new Map<string, string>();
const pending = new Map<string, Promise<string | null>>();
const packBufs = new Map<number, ArrayBuffer>();
const packJobs = new Map<number, Promise<ArrayBuffer | null>>();

function getPack(i: number): Promise<ArrayBuffer | null> {
    const have = packBufs.get(i);
    if (have) return Promise.resolve(have);
    const inFlight = packJobs.get(i);
    if (inFlight) return inFlight;
    const job = (async () => {
        try {
            const res = await fetch(PACKS[i]);
            if (!res.ok) return null;
            const buf = await res.arrayBuffer();
            if (!buf.byteLength) return null;
            packBufs.set(i, buf);
            return buf;
        } catch {
            return null;
        } finally {
            packJobs.delete(i);
        }
    })();
    packJobs.set(i, job);
    return job;
}

function load(key?: string): Promise<string | null> {
    if (!key) return Promise.resolve(null);
    const have = urls.get(key);
    if (have) return Promise.resolve(have);
    const inFlight = pending.get(key);
    if (inFlight) return inFlight;
    const job = (async () => {
        try {
            const at = INDEX[key];
            if (!at) return null;
            const buf = await getPack(at[0]);
            if (!buf) return null;
            const part = buf.slice(at[1], at[1] + at[2]);
            if (!part.byteLength) return null;
            const url = URL.createObjectURL(new Blob([part], { type: 'audio/mpeg' }));
            urls.set(key, url);
            return url;
        } catch {
            return null;
        } finally {
            pending.delete(key);
        }
    })();
    pending.set(key, job);
    return job;
}

/** Bytes per pack, so a background prefetch can stop before it eats a data plan. */
const PACK_SIZE: number[] = [];
for (const k in INDEX) { const at = INDEX[k]; PACK_SIZE[at[0]] = (PACK_SIZE[at[0]] || 0) + at[2]; }

/**
 * Fetch the packs behind these clips quietly, in order, one at a time. Called after the page is
 * interactive so the first tap does not wait on a cold download. It stops early on a data-saver
 * or a slow connection, and it never blocks anything: a clip that is still missing falls back to
 * the loading line and to load() on demand.
 */
export function prefetchKeys(keys: string[], budgetBytes = 12 * 1024 * 1024) {
    try {
        const conn: any = (navigator as any).connection;
        if (conn && (conn.saveData || /(^|-)2g/.test(String(conn.effectiveType || '')))) return;
        const order: number[] = [];
        const seen = new Set<number>();
        for (const k of keys) {
            const at = INDEX[k];
            if (!at || seen.has(at[0])) continue;
            seen.add(at[0]);
            order.push(at[0]);
        }
        let spent = 0;
        const step = (i: number) => {
            if (i >= order.length || spent >= budgetBytes) return;
            const idx = order[i];
            if (packBufs.has(idx)) { spent += PACK_SIZE[idx] || 0; step(i + 1); return; }
            void getPack(idx).then(buf => {
                if (buf) spent += buf.byteLength;
                window.setTimeout(() => step(i + 1), 250);
            });
        };
        window.setTimeout(() => step(0), 300);
    } catch { /* a background nicety must never break the page */ }
}

/** The page can turn the quiet warm-up off; playing on a tap still loads the clip. */
let warmOn = true;
export function setWarmEnabled(on: boolean) { warmOn = on; }

/** Start loading before the press so the button plays straight away. */
export function warm(key?: string) {
    if (!warmOn) return;
    void load(key);
}

export function ready(key?: string) {
    return !!key && urls.has(key);
}

export type Player = { stop: () => void };

export function play(key: string, onStart: () => void, onEnd: () => void, onFail: () => void): Player {
    let stopped = false;
    let started = false;
    let audio: HTMLAudioElement | null = null;
    // A pack fetch that hangs, or a clip that never reaches "playing", must not leave the
    // button spinning for ever: after this long the caller is told it failed.
    const stall = window.setTimeout(() => {
        if (stopped || started) return;
        stopped = true;
        try { audio?.pause(); } catch { /* ignore */ }
        onFail();
    }, 12000);
    const clear = () => window.clearTimeout(stall);
    const start = async () => {
        const url = await load(key);
        if (stopped) return;
        if (!url) { clear(); onFail(); return; }
        audio = new Audio(url);
        audio.addEventListener('playing', () => { if (!stopped) { started = true; clear(); onStart(); } }, { once: true });
        audio.addEventListener('ended', () => { if (!stopped) onEnd(); }, { once: true });
        audio.addEventListener('error', () => { if (!stopped) { clear(); onFail(); } }, { once: true });
        try {
            await audio.play();
        } catch {
            if (!stopped) { clear(); onFail(); }
        }
    };
    void start();
    return {
        stop: () => {
            stopped = true;
            clear();
            try { audio?.pause(); } catch { /* ignore */ }
        },
    };
}

/**
 * Play one stretch of a clip: the sentence-by-sentence player for shadowing. The clip is the
 * same recorded passage the page already ships, so nothing here uses the device voice. The
 * speed is the clip's own playback rate, and a loop repeats the same stretch until it is stopped.
 */
export function playRange(key: string, from: number, to: number, rate: number, loop: boolean, onStart: () => void, onEnd: () => void, onFail: () => void): Player {
    let stopped = false;
    let started = false;
    let audio: HTMLAudioElement | null = null;
    let tick = 0;
    const stall = window.setTimeout(() => {
        if (stopped || started) return;
        stopped = true;
        try { audio?.pause(); } catch { /* ignore */ }
        onFail();
    }, 12000);
    const clear = () => { window.clearTimeout(stall); if (tick) { window.clearInterval(tick); tick = 0; } };
    const start = async () => {
        const url = await load(key);
        if (stopped) return;
        if (!url) { clear(); onFail(); return; }
        const a = new Audio(url);
        audio = a;
        a.playbackRate = rate;
        try { (a as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true; } catch { /* older browsers */ }
        const seek = () => { try { a.currentTime = from; } catch { /* the clip is not seekable yet */ } };
        if (a.readyState >= 1) seek(); else a.addEventListener('loadedmetadata', seek, { once: true });
        tick = window.setInterval(() => {
            if (stopped) return;
            if (a.currentTime >= to - 0.03) {
                if (loop) seek();
                else { a.pause(); clear(); onEnd(); }
            }
        }, 60);
        a.addEventListener('playing', () => { if (!stopped) { started = true; window.clearTimeout(stall); onStart(); } }, { once: true });
        a.addEventListener('error', () => { if (!stopped) { clear(); onFail(); } }, { once: true });
        try {
            await a.play();
        } catch {
            if (!stopped) { clear(); onFail(); }
        }
    };
    void start();
    return {
        stop: () => {
            stopped = true;
            clear();
            try { audio?.pause(); } catch { /* ignore */ }
        },
    };
}
