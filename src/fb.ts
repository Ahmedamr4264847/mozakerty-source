// Google sign-in and progress sync for the study page.
//
// The Firebase SDK is fetched from Google's CDN the first time it is needed, so the page opens
// and works with no network at all; only sign-in and sync need it. The config below is the
// public client config of the project, the same values any web app ships in its page.

export const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyAJmTogC9LTaKM3A3Dym9MYlnJ1R6F9Jrs',
    authDomain: 'mozakerty-3c21a.firebaseapp.com',
    projectId: 'mozakerty-3c21a',
    storageBucket: 'mozakerty-3c21a.firebasestorage.app',
    messagingSenderId: '251544400248',
    appId: '1:251544400248:web:d93bff8cfa1121e314188d',
    measurementId: 'G-ZCHKNHGFG7',
};

export type Fb = any;

const VERSION = '11.10.0';
const CDN = 'https://www.gstatic.com/firebasejs/' + VERSION + '/';

let pending: Promise<Fb> | null = null;

// Loads firebase-app/auth/firestore as one module script and hands back the pieces the page
// uses. Rejects instead of hanging when the CDN is unreachable, so the page can offer بعدين.
export function loadFirebase(): Promise<Fb> {
    if (pending) return pending;
    pending = new Promise<Fb>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('sdk-timeout')), 25000);
        const ok = () => {
            clearTimeout(timer);
            const fb = (window as any).__rtsFb;
            if (fb) resolve(fb);
            else reject(new Error('sdk-missing'));
        };
        const bad = () => {
            clearTimeout(timer);
            reject(new Error('sdk-failed'));
        };
        window.addEventListener('rts-fb-ready', ok, { once: true });
        window.addEventListener('rts-fb-error', bad, { once: true });
        const code = [
            "import { initializeApp } from '" + CDN + "firebase-app.js';",
            "import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, setPersistence, browserLocalPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, RecaptchaVerifier, signInWithPhoneNumber } from '" + CDN + "firebase-auth.js';",
            "import { getFirestore, doc, getDoc, setDoc } from '" + CDN + "firebase-firestore.js';",
            'const app = initializeApp(' + JSON.stringify(FIREBASE_CONFIG) + ');',
            'const auth = getAuth(app);',
            'const db = getFirestore(app);',
            'setPersistence(auth, browserLocalPersistence).catch(function () {});',
            'window.__rtsFb = { app: app, auth: auth, db: db, GoogleAuthProvider: GoogleAuthProvider, signInWithPopup: signInWithPopup, onAuthStateChanged: onAuthStateChanged, signOut: signOut, signInWithEmailAndPassword: signInWithEmailAndPassword, createUserWithEmailAndPassword: createUserWithEmailAndPassword, RecaptchaVerifier: RecaptchaVerifier, signInWithPhoneNumber: signInWithPhoneNumber, doc: doc, getDoc: getDoc, setDoc: setDoc };',
            "window.dispatchEvent(new Event('rts-fb-ready'));",
        ].join('\n');
        const el = document.createElement('script');
        el.type = 'module';
        el.textContent = code;
        el.onerror = bad;
        document.head.appendChild(el);
    });
    return pending;
}

// What one level's document holds. `level` itself is dropped: the level is in the path.
export function cloudPayload(d: any) {
    const body = {
        words: Array.isArray(d.words) ? d.words : [],
        known: Array.isArray(d.known) ? d.known : [],
        review: d.review && typeof d.review === 'object' ? d.review : {},
        days: d.days && typeof d.days === 'object' ? d.days : {},
        doneDays: Array.isArray(d.doneDays) ? d.doneDays : [],
        autoDays: Array.isArray(d.autoDays) ? d.autoDays : [],
        next: typeof d.next === 'number' ? d.next : 1,
        oxDay: typeof d.oxDay === 'number' ? d.oxDay : 1,
        sel: typeof d.sel === 'string' ? d.sel : 'd1',
        mid: typeof d.mid === 'boolean' ? d.mid : null,
        startedAt: d.startedAt || null,
        finishedAt: d.finishedAt || null,
        carry: d.carry || null,
        carryLater: typeof d.carryLater === 'boolean' ? d.carryLater : null,
        tests: d.tests || null,
        updatedAt: Date.now(),
    };
    // Firestore rejects undefined values anywhere in a document, and the app's records carry
    // plenty of optional fields, so the payload goes through JSON once before it is written.
    return JSON.parse(JSON.stringify(body));
}

function uniq<T>(...lists: (T[] | undefined)[]): T[] {
    const out: T[] = [];
    const seen = new Set<any>();
    lists.forEach(list => (Array.isArray(list) ? list : []).forEach(x => {
        const key = x as any;
        if (!seen.has(key)) { seen.add(key); out.push(x); }
    }));
    return out;
}

// Local progress and account progress are added together, never one overwriting the other:
// a word either side has stays, counters take the further of the two, and a finished day on
// either side counts as finished. Used the first time a browser signs in, and on every load
// for a browser that is already signed in.
export function mergeData(local: any, remote: any): any {
    if (!remote) return local;
    const byId = new Map<number, any>();
    (Array.isArray(remote.words) ? remote.words : []).forEach((w: any) => byId.set(w.id, w));
    (Array.isArray(local.words) ? local.words : []).forEach((w: any) => {
        const r = byId.get(w.id);
        byId.set(w.id, r ? { ...r, ...w } : w);
    });
    const words = Array.from(byId.values()).sort((a, b) => (a.id ?? 0) - (b.id ?? 0));

    const review: Record<string, { known: string[]; unknown: string[] }> = {};
    const rk = Object.keys(remote.review || {});
    const lk = Object.keys(local.review || {});
    uniq(rk, lk).forEach(k => {
        const a = (remote.review || {})[k] || {};
        const b = (local.review || {})[k] || {};
        review[k] = { known: uniq(a.known, b.known), unknown: uniq(a.unknown, b.unknown) };
    });

    const days: Record<string, number[]> = {};
    const rd = Object.keys(remote.days || {});
    const ld = Object.keys(local.days || {});
    uniq(rd, ld).forEach(k => {
        const a = (remote.days || {})[k] || [];
        const b = (local.days || {})[k] || [];
        days[k] = a.length >= b.length ? a : b;
    });

    return {
        ...local,
        words,
        known: uniq(remote.known, local.known),
        review,
        days,
        doneDays: uniq(remote.doneDays, local.doneDays).sort((a, b) => a - b),
        autoDays: uniq(remote.autoDays, local.autoDays).sort((a, b) => a - b),
        next: Math.max(local.next || 1, remote.next || 1),
        oxDay: Math.max(local.oxDay || 1, remote.oxDay || 1),
        sel: local.sel || remote.sel || 'd1',
        mid: typeof local.mid === 'boolean' ? local.mid : remote.mid,
        startedAt: local.startedAt || remote.startedAt,
        finishedAt: local.finishedAt || remote.finishedAt,
        carry: local.carry || remote.carry,
        carryLater: typeof local.carryLater === 'boolean' ? local.carryLater : remote.carryLater,
        tests: { ...(remote.tests || {}), ...(local.tests || {}) },
    };
}
