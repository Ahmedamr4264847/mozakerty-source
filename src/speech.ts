// Word and passage audio from Google Translate's speech endpoint (no key, no sign-up).
// Media elements are not subject to CORS, so an <audio> element can play it directly.
// Every element is kept warm so a second play is immediate, and the phone's own
// speech engine stays as the fallback when the network or the audio fails.

const BASE = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&ttsspeed=0.9&q=';

const warm = new Map<string, HTMLAudioElement>();

export function ttsSrc(text: string) {
    return BASE + encodeURIComponent(text);
}

export function warmTts(text: string): HTMLAudioElement | null {
    if (!text) return null;
    const have = warm.get(text);
    if (have) return have;
    try {
        const a = new Audio(ttsSrc(text));
        a.preload = 'auto';
        a.load();
        warm.set(text, a);
        return a;
    } catch {
        return null;
    }
}

/** 0-4 as the media element reports it; -1 when nothing is loading for that text. */
export function warmState(text: string): number {
    const el = warm.get(text);
    return el ? el.readyState : -1;
}

/** Split a passage into pieces the endpoint accepts (it rejects long text). */
export function chunkText(text: string, max = 170): string[] {
    const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
    const out: string[] = [];
    let cur = '';
    const push = () => { if (cur.trim()) { out.push(cur.trim()); cur = ''; } };
    for (const sentence of sentences) {
        const s = sentence.trim();
        if (!s) continue;
        if ((cur + ' ' + s).trim().length <= max) { cur = (cur + ' ' + s).trim(); continue; }
        push();
        if (s.length <= max) { cur = s; continue; }
        let part = '';
        for (const w of s.split(/\s+/)) {
            if ((part + ' ' + w).trim().length <= max) part = (part + ' ' + w).trim();
            else { if (part) out.push(part); part = w; }
        }
        cur = part;
    }
    push();
    return out.length ? out : [text.slice(0, max)];
}

export type TtsPlayer = { stop: () => void; done: Promise<boolean> };

export function playTts(chunks: string[], onFirstPlay: () => void, onFail: () => void): TtsPlayer {
    let i = 0;
    let stopped = false;
    let started = false;
    let current: HTMLAudioElement | null = null;
    let settle: (ok: boolean) => void = () => { };
    const done = new Promise<boolean>(r => { settle = r; });
    const finish = (ok: boolean) => {
        if (stopped) return;
        stopped = true;
        settle(ok);
    };
    const fail = () => {
        if (stopped) return;
        if (started) { finish(true); return; }
        stopped = true;
        settle(false);
        onFail();
    };
    const step = () => {
        if (stopped) return;
        if (i >= chunks.length) { finish(true); return; }
        const chunk = chunks[i++];
        warmTts(chunks[i]); // fetch the next piece while this one plays
        const el = warmTts(chunk) ?? new Audio(ttsSrc(chunk));
        current = el;
        el.addEventListener('ended', step, { once: true });
        el.addEventListener('error', fail, { once: true });
        try { el.currentTime = 0; } catch { /* not loaded yet */ }
        const p = el.play();
        if (p && typeof p.then === 'function') {
            p.then(() => { if (!started && !stopped) { started = true; onFirstPlay(); } }).catch(() => fail());
        } else if (!started && !stopped) {
            started = true;
            onFirstPlay();
        }
    };
    step();
    return {
        stop: () => {
            if (stopped) return;
            stopped = true;
            try { current?.pause(); } catch { /* ignore */ }
            settle(false);
        },
        done,
    };
}

/** The phone's own speech engine, used when the Google audio cannot play. */
export function phoneSpeak(text: string, rate = 0.85): { ok: boolean; msg: string } {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
        return { ok: false, msg: 'تليفونك أو المتصفح ده مفيهوش صوت للقراءة.' };
    }
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    if (voices.length && !voices.some(v => (v.lang || '').toLowerCase().indexOf('en') === 0)) {
        return { ok: false, msg: 'تليفونك مفيهوش صوت إنجليزي.' };
    }
    try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = rate;
        synth.speak(u);
        return { ok: true, msg: '' };
    } catch {
        return { ok: false, msg: 'الصوت مشتغلش على تليفونك.' };
    }
}
