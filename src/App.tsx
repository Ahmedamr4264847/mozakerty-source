import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ALTS } from './alts';
import { OX, type OxDay, type OxPassage } from './oxfordData';
import { CONSOL, type ConsolQ } from './consolidation';
import { REV_PASSAGES } from './reviewPassages';
import { SPACED } from './spaced';
import { PASSAGE_QS } from './passageQs';
import { SENT } from './sentences';
import { ruleAt, ruleById, rulesOf, type GrammarQ, type GrammarRule, type GrammarVideo } from './grammar';
import { EXTRAS, LEVEL_INFO, LEVEL_ORDER, TEST_Q, TRACKS, type Level } from './tracks';
import { EXTRA_AUDIO, PASSAGE_AUDIO, WORD_AUDIO } from './audioPacks';
import { play, playRange, prefetchKeys, setWarmEnabled, warm, type Player } from './audio';
import { phoneSpeak } from './speech';
import { Callout, Closing, FileButton, FileCard, Group, Header, Paragraph, useLocalState } from '@instinct/files';
import { cloudPayload, loadFirebase, mergeData, type Fb } from './fb';

type Word = { id: number; en: string; ar: string; uses: number; own?: boolean; s?: string };
type ReviewState = { known: string[]; unknown: string[] };
// A level can count the material before the day he started on: either he claimed those words
// (choice) or earned them in a short test. The record says which, so the counter shows the two
// apart. Which words that is comes from his starting point, not from the record.
type Carry = { how: 'test' | 'choice'; score?: number; total?: number };
// Gates he has passed: the test at the end of each half, then the level's own test and the
// cumulative one. The level only counts as finished when all of them are done.
type Tests = { half?: boolean; half2?: boolean; level?: boolean; cum?: boolean };
type Data = { words: Word[]; next: number; days: Record<string, number[]>; oxDay: number; sel: string; review: Record<string, ReviewState>; doneDays: number[]; known: string[]; autoDays: number[]; level?: Level | null; startedAt?: string; finishedAt?: string; carry?: Carry; carryLater?: boolean; tests?: Tests };

// B2 used to be two levels (B2 and B2 الجزء التاني). They are one level now, 45 days, with the old
// part two sitting on days 21-45. Progress saved under the part-two keys is moved into the merged
// level once, before anything renders, so nothing he already did is lost. The old keys are left as
// they are: they are never read again, and leaving them makes a rollback harmless.
function migrateMergedLevels() {
    try {
        const K = 'rts.v2.';
        if (localStorage.getItem(K + 'B2.merged') === '1') return;
        const read = (key: string) => { try { const v = localStorage.getItem(K + key); return v ? JSON.parse(v) : null; } catch { return null; } };
        const partCore = read('B2B.core');
        const partWords: any[] = [];
        for (let i = 0; i < CHUNKS; i++) {
            const c = read('B2B.words.' + i);
            if (Array.isArray(c)) partWords.push(...c);
        }
        if (!partCore && !partWords.length) return;
        const SHIFT = 20;
        const core = read('B2.core') || {};
        const shiftNum = (n: number) => (Number.isFinite(n) ? n + SHIFT : n);
        // core.days is keyed by calendar date (the step ticks for a given day), so the two lists
        // merge on their own keys with the merged level's own entries winning.
        const days = { ...((partCore?.days) || {}), ...(core.days || {}) };
        const doneDays = Array.from(new Set([...(core.doneDays || []), ...((partCore?.doneDays || []).map(shiftNum))]));
        const autoDays = Array.from(new Set([...(core.autoDays || []), ...((partCore?.autoDays || []).map(shiftNum))]));
        const partSel = parseInt(String(partCore?.sel || 'd1').replace(/^d/, ''), 10);
        const sel = core.sel && core.sel !== 'd1' ? core.sel : (Number.isFinite(partSel) ? 'd' + shiftNum(partSel) : 'd1');
        const oxDay = core.oxDay && core.oxDay > 1 ? core.oxDay : shiftNum(partCore?.oxDay || 1);
        const merged = { ...core, sel, oxDay, days, doneDays, autoDays };
        localStorage.setItem(K + 'B2.core', JSON.stringify(merged));
        // Words: his own list and the part-two list, in order, back into the fixed chunks.
        const words: any[] = [];
        for (let i = 0; i < CHUNKS; i++) {
            const c = read('B2.words.' + i);
            if (Array.isArray(c)) words.push(...c);
        }
        const all = [...words, ...partWords];
        for (let i = 0; i < CHUNKS; i++) localStorage.setItem(K + 'B2.words.' + i, JSON.stringify(all.slice(i * WORD_CHUNK, (i + 1) * WORD_CHUNK)));
        const known = Array.from(new Set([...(read('B2.known') || []), ...(read('B2B.known') || [])]));
        localStorage.setItem(K + 'B2.known', JSON.stringify(known));
        const rev = { ...(read('B2B.review') || {}), ...(read('B2.review') || {}) };
        localStorage.setItem(K + 'B2.review', JSON.stringify(rev));
        localStorage.setItem(K + 'B2.merged', '1');
        if (localStorage.getItem(K + 'ui')) {
            try {
                const ui = JSON.parse(localStorage.getItem(K + 'ui') || '{}');
                if (ui && ui.level === 'B2B') localStorage.setItem(K + 'ui', JSON.stringify({ ...ui, level: 'B2' }));
            } catch { /* leave the saved choice alone */ }
        }
    } catch { /* a blocked storage must never stop the page from loading */ }
}
const TARGET = 5;
// Progress is stored as a fixed list of word chunks (see useLevelStore): WORD_CHUNK words per
// chunk, CHUNKS chunks per level. A1 is the widest level at 840 words, so the capacity has to
// sit above that, and the add-word cap is the capacity itself: anything the page accepts has to
// survive a reload.
const WORD_CHUNK = 200;
const CHUNKS = 10;
const MAX_WORDS = WORD_CHUNK * CHUNKS;
// Runs once, before the first render, so the merged B2 level already holds any part-two progress.
migrateMergedLevels();
// Every count the page shows is computed from what is actually here: no round numbers and
// nothing aspirational. TRACK_WORDS are the words taught in the days; the extra section at
// the end of each level is counted on its own.
const TRACK_WORDS = LEVEL_ORDER.reduce((n, l) => n + LEVEL_INFO[l].words, 0);
const lvlName = (l: (typeof LEVEL_ORDER)[number]) => LEVEL_INFO[l].name;
// The intro says how many levels there are in words; it is counted, so a merge cannot leave it stale.
const STAGE_COUNT: Record<number, string> = { 1: 'مرحلة واحدة', 2: 'مرحلتين', 3: 'تلات مراحل', 4: 'أربع مراحل', 5: 'خمس مراحل', 6: 'ست مراحل', 7: 'سبع مراحل' };
const EXTRA_WORDS = LEVEL_ORDER.reduce((n, l) => n + EXTRAS[l].length, 0);
const PAGE_WORDS = TRACK_WORDS + EXTRA_WORDS;
const PAGE_DAYS = LEVEL_ORDER.reduce((n, l) => n + LEVEL_INFO[l].days, 0);
const EMPTY: Data = { words: [], next: 1, days: {}, oxDay: 1, sel: 'd1', review: {}, doneDays: [], known: [], autoDays: [], level: null };

const STEPS = [
    { id: 1, title: 'اسمع القطع', min: 10, text: 'اسمع قطع اليوم كلها من غير ما تبص على النص. اسمع كل واحدة مرتين.' },
    { id: 2, title: 'قلّد النطق', min: 15, text: 'اسمع جملة وقولها بصوت عالي بنفس النغمة والسرعة. كرر لحد ما تبقى زيها.' },
    { id: 3, title: 'اقرا واختار كلماتك', min: 10, text: 'اقرا قطع اليوم كلها. الكلمات اللي عليها خلفية هي كلمات اليوم، اضغط على أي واحدة تشوف معناها.' },
    { id: 4, title: 'استخدم كل كلمة في كلامك', min: 20, text: 'قول جمل من عندك بكل كلمة بصوتك. كل مرة تستخدمها فعلاً اضغط زرار الكلمة في كلماتي.' },
    { id: 5, title: 'راجع', min: 5, text: 'بص على كلمات اليوم وقول كل واحدة في جملة تانية.' },
];

const FOCUS = ['قواعد', 'سمع', 'قراءة', 'كتابة', 'كلام', 'مراجعة'];
const DAY_NAMES = ['الأحد', 'الإثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];

function cairoToday() {
    // Intl can be missing or restricted on some in-app browsers; never let the date kill the page.
    try {
        const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date());
        const get = (t: string) => parts.find(p => p.type === t)?.value ?? '';
        const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
        const key = `${get('year')}-${get('month')}-${get('day')}`;
        if (!key || key.startsWith('-')) throw new Error('bad date');
        return { key, wd };
    } catch {
        const d = new Date();
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        return { key, wd: d.getDay() };
    }
}

type NavItem = { key: string; label: string; type: 'day' | 'review' | 'month' | 'grammar'; from: number; to: number; rule?: string };

const MONTH_DAYS = 30;

function buildNav(days: OxDay[], level: Level): NavItem[] {
    const items: NavItem[] = [];
    days.forEach(d => {
        items.push({ key: 'd' + d.n, label: d.label, type: 'day', from: d.n, to: d.n });
        // A grammar rule sits between the days, at the point of the level where it is taught.
        const g = ruleAt(level, d.n);
        if (g) items.push({ key: 'g' + g.id, label: 'جرامر', type: 'grammar', from: d.n, to: d.n, rule: g.id });
        if (d.n % 5 === 0) items.push({ key: 'r' + d.n / 5, label: 'مراجعة', type: 'review', from: d.n - 4, to: d.n });
    });
    // A short review over the days after the last five-day block (A1 days 26-28, B1 days 21-23),
    // when the track ends with two or more days of its own.
    const tail = days.length % 5;
    if (tail >= 2) {
        items.push({ key: 'rt', label: 'مراجعة', type: 'review', from: days.length - tail + 1, to: days.length });
    }
    // A closing review over the whole track, once it is finished.
    if (days.length) items.push({ key: 'm1', label: 'مراجعة ختامية', type: 'month', from: 1, to: days.length });
    return items;
}

function meaningOf(p: OxPassage, w: string): string {
    return p.ar[w] ?? OX.common[w] ?? OX.core[w] ?? '';
}

function Meter({ n, total }: { n: number; total: number }) {
    return <span className="rts-meter" aria-hidden="true">{Array.from({ length: total }, (_, i) => <span key={i} className={i < n ? 'rts-meter-bar is-on' : 'rts-meter-bar'} />)}</span>;
}

function Stat({ value, label }: { value: string; label: string }) {
    return <div className="rts-stat"><span className="rts-stat-value">{value}</span><span className="rts-stat-label">{label}</span></div>;
}

const PLAY_ICON = (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M4 9.6v4.8a1 1 0 0 0 1 1h2.9l4.9 3.4V5.2L7.9 8.6H5a1 1 0 0 0-1 1Z" fill="currentColor" />
        <path d="M16.4 8.4a5 5 0 0 1 0 7.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
);

const STOP_ICON = (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor" />
    </svg>
);

// The three questions on a day's own passage. Same shape and same right/wrong feedback as the
// questions on the review passages, then the percentage at the end. Nothing is recorded and
// nothing gates the next day: it is here so the reading is checked right after it.
function PassageQuiz({ qs }: { qs: ConsolQ[] }) {
    const [round, setRound] = useState(0);
    const [picked, setPicked] = useState<Record<number, number>>({});
    // The options are shuffled once per question, so the right one is not always first. The
    // shuffled position of the right answer is kept, so the marking and the count stay correct.
    const order = useMemo(() => qs.map(q => {
        const pairs = shuffle(q.opts.map((t, j) => ({ t, ok: j === q.a })));
        return { opts: pairs.map(x => x.t), a: pairs.findIndex(x => x.ok) };
    }), [qs, round]);
    const answered = qs.filter((_, i) => picked[i] !== undefined).length;
    const right = qs.filter((_, i) => picked[i] === order[i].a).length;
    const done = answered === qs.length;
    return <div className="rts-pqs">
        <div className="rts-pqs-head">
            <span className="rts-pqs-title">أسئلة على القطعة</span>
            <span className="rts-pqs-count">{qs.length} أسئلة</span>
        </div>
        {qs.map((q, i) => {
            const choice = picked[i];
            return <div key={i} className="rts-exam-q">
                <span className="rts-exam-step">سؤال {i + 1} من {qs.length}</span>
                <p className="rts-exam-word" dir="ltr" style={{ fontSize: 15, fontWeight: 600 }}>{q.q}</p>
                <div className="rts-exam-opts">
                    {order[i].opts.map((opt, oi) => {
                        const isRight = oi === order[i].a;
                        const isPicked = choice === oi;
                        const cls = choice === undefined ? 'rts-opt' : isRight ? 'rts-opt is-right' : isPicked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                        return <button key={opt} type="button" dir="ltr" className={cls} disabled={choice !== undefined}
                            onClick={() => setPicked(prev => ({ ...prev, [i]: oi }))}>{opt}</button>;
                    })}
                </div>
            </div>;
        })}
        {done && <p className="rts-exam-score">جبت <b>{right}</b> من {qs.length}، ودي <b>{Math.round((right / qs.length) * 100)}%</b></p>}
        {done && <p className="rts-hint">{right === qs.length ? 'كله صح.' : 'اقرا القطعة تاني وشوف الكلمات اللي غلطت فيها.'}</p>}
        {done && <div className="rts-rev-actions"><FileButton variant="secondary" compact onClick={() => { setPicked({}); setRound(r => r + 1); }}>الأسئلة تاني</FileButton></div>}
    </div>;
}

// Shadowing: the recorded passage is played one sentence at a time, so he hears a sentence and
// repeats it. The offsets are the pauses already inside the same recorded clip, so nothing here
// uses the device voice. A speed control slows the clip down and a loop keeps one sentence going.
function splitSents(text: string): string[] {
    const out: string[] = [];
    let cur = '';
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        cur += ch;
        if ((ch === '.' || ch === '!' || ch === '?') && /\s/.test(text[i + 1] ?? ' ')) {
            if (cur.trim()) out.push(cur.trim());
            cur = '';
        }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
}

function ShadowPanel({ p }: { p: OxPassage }) {
    const sents = useMemo(() => splitSents(p.text), [p.text]);
    const spans = SENT[p.id];
    const [at, setAt] = useState(0);
    const [rate, setRate] = useState(1);
    const [loop, setLoop] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [msg, setMsg] = useState('');
    const player = useRef<Player | null>(null);
    const fits = !!spans && spans.length === sents.length;
    const stopAll = () => { player.current?.stop(); player.current = null; setPlaying(false); };
    useEffect(() => () => { player.current?.stop(); }, []);
    // Changing the sentence, the speed or the loop starts from a clean state, so a sentence
    // never carries on playing after he has moved to another one.
    useEffect(() => { player.current?.stop(); player.current = null; setPlaying(false); setMsg(''); }, [at, rate, loop]);
    if (!fits) return null;
    const playNow = () => {
        player.current?.stop();
        const [a, b] = spans[at];
        setMsg('');
        player.current = playRange('p:' + p.id, a, b, rate, loop,
            () => setPlaying(true),
            () => setPlaying(false),
            () => { setPlaying(false); setMsg('التسجيل مشتغلش. جرب تاني.'); });
    };
    return <div className="rts-shadow">
        <div className="rts-shadow-head">
            <span className="rts-shadow-title">شدووينج</span>
            <span className="rts-shadow-count">جملة {at + 1} من {sents.length}</span>
        </div>
        <p className="rts-hint">اسمع الجملة، وبعدين قولها بصوت عالي، وبعد كده اللي بعدها.</p>
        <p className="rts-shadow-sent" dir="ltr" lang="en">{sents[at]}</p>
        <div className="rts-shadow-actions">
            {playing
                ? <FileButton variant="secondary" compact onClick={stopAll}>وقف</FileButton>
                : <FileButton variant="primary" compact onClick={playNow}>{loop ? 'اسمع وكرر' : 'اسمع الجملة'}</FileButton>}
            <FileButton variant="secondary" compact onClick={() => setAt(i => Math.max(0, i - 1))}>اللي قبلها</FileButton>
            <FileButton variant="secondary" compact onClick={() => setAt(i => Math.min(sents.length - 1, i + 1))}>اللي بعدها</FileButton>
        </div>
        <div className="rts-shadow-row">
            <span className="rts-shadow-label">السرعة</span>
            {[1, 0.75, 0.5].map(r => <button key={r} type="button" className={rate === r ? 'rts-chip is-on' : 'rts-chip'} onClick={() => setRate(r)}>{r}×</button>)}
        </div>
        <div className="rts-shadow-row">
            <span className="rts-shadow-label">كرر الجملة</span>
            <button type="button" className={loop ? 'rts-chip is-on' : 'rts-chip'} onClick={() => setLoop(l => !l)}>{loop ? 'شغال' : 'مقفول'}</button>
        </div>
        {msg && <p className="rts-note" role="status">{msg}</p>}
    </div>;
}

function OxCard({ p, tapped, onTap, onAdd, onKnow, glossary = true, prefetch = true, inlineAr = false, qs }: { p: OxPassage; tapped: string | null; onTap: (w: string | null) => void; onAdd: (en: string, ar: string) => void; onKnow?: (w: string, ar: string, s: string) => void; glossary?: boolean; prefetch?: boolean; inlineAr?: boolean; qs?: ConsolQ[] }) {
    const [speakMsg, setSpeakMsg] = useState('');
    const [playing, setPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [wordMsg, setWordMsg] = useState('');
    const [shadow, setShadow] = useState(false);
    const [wordState, setWordState] = useState<'idle' | 'loading' | 'playing'>('idle');
    const passage = useRef<{ stop: () => void } | null>(null);
    const word = useRef<{ stop: () => void } | null>(null);
    const targets = new Set(p.targets);
    // Each word carries the punctuation that follows it, so a full stop never wraps onto
    // the next line on its own when the word is a highlighted button.
    const pieces: { w?: string; tail?: string; text?: string }[] = [];
    {
        // A hyphen or an apostrophe inside a word keeps it whole, so "t-shirt", "wi-fi" and
        // "o'clock" are one tappable word and not two.
        const tokens = p.text.split(/([A-Za-z][A-Za-z'\u2019-]*)/);
        for (let i = 0; i < tokens.length; i++) {
            const t = tokens[i];
            if (!t) continue;
            if (/^[A-Za-z][A-Za-z'\u2019-]*$/.test(t)) {
                let tail = '';
                const next = tokens[i + 1];
                if (next) {
                    const lead = (next.match(/^[.,;:!?)\]]+/) || [''])[0];
                    if (lead) { tail = lead; tokens[i + 1] = next.slice(lead.length); }
                }
                pieces.push({ w: t, tail });
            } else pieces.push({ text: t });
        }
    }
    // An entry written as more than one word ("ice cream", "because of", "per cent") is merged
    // back into one tappable piece, so a tap on it opens that entry's meaning instead of only the
    // first word's. Longer entries win when they overlap.
    {
        const norm = (s: string) => s.toLowerCase().replace(/\u2019/g, "'");
        const phrases = p.targets.map(norm).filter(t => t.includes(' ')).sort((a, b) => b.split(' ').length - a.split(' ').length);
        for (const ph of phrases) {
            const parts = ph.split(' ');
            const widx: number[] = [];
            pieces.forEach((pc, i) => { if (pc.w) widx.push(i); });
            for (let s = 0; s + parts.length <= widx.length; s++) {
                let ok = true;
                for (let k = 0; k < parts.length; k++) {
                    const pc = pieces[widx[s + k]];
                    if (!pc.w || norm(pc.w) !== parts[k]) { ok = false; break; }
                }
                if (!ok) continue;
                const first = widx[s];
                const last = widx[s + parts.length - 1];
                const label = parts.map((_, k) => pieces[widx[s + k]].w).join(' ');
                pieces[first] = { w: label, tail: pieces[last].tail };
                for (let k = 1; k < parts.length; k++) pieces[widx[s + k]] = { text: '' };
                break;
            }
        }
    }
    // "عارفها" files the sentence written for the word into his own words; the word itself stays
    // in the passage unchanged and stays in the quizzes, so the recorded passage audio still fits.
    const [savedWord, setSavedWord] = useState<string | null>(null);
    // A note from the last word's audio ("التسجيل مشتغلش...") must not follow him to the next word.
    useEffect(() => {
        setWordMsg('');
        setWordState('idle');
        setSavedWord(null);
        if (word.current) { word.current.stop(); word.current = null; }
    }, [tapped]);
    const shown = tapped;
    const shownAr = shown ? meaningOf(p, shown) : '';
    const passageAudio = PASSAGE_AUDIO[p.id];
    const wordAudio = shown ? (WORD_AUDIO[shown] ?? WORD_AUDIO[shown.toLowerCase()]) : undefined;
    const alt = tapped ? ALTS[p.id]?.[tapped] : undefined;
    const canKnow = !!(tapped && alt);
    // Plain words (not one of the day's 30) can be saved to كلماتي; a stored meaning is used
    // when the page has one, otherwise the same live Google Translate lookup the pasted-text
    // section uses. Nothing is added without a meaning.
    const [gloss, setGloss] = useState<{ state: 'idle' | 'loading' | 'ok' | 'error'; text: string }>({ state: 'idle', text: '' });
    useEffect(() => { setGloss({ state: 'idle', text: '' }); }, [tapped]);
    // The meaning panel is pinned to the bottom of the screen while it is open, so room is kept
    // under the page for it: everything stays reachable and nothing hides behind it.
    const dock = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (!tapped) return;
        const el = dock.current;
        // The page scrolls inside #root on the published site and inside the window in the File
        // preview, so the room for the panel goes on whichever element actually scrolls.
        let host: HTMLElement = document.body;
        for (let n: HTMLElement | null = el?.parentElement ?? null; n; n = n.parentElement) {
            const cs = getComputedStyle(n);
            if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 1) { host = n; break; }
        }
        const prev = host.style.paddingBottom;
        const fit = () => {
            const h = el ? el.getBoundingClientRect().height : 0;
            host.style.paddingBottom = h ? Math.round(h) + 16 + 'px' : prev;
        };
        document.body.classList.add('rts-dock-open');
        fit();
        const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(fit) : null;
        if (ro && el) ro.observe(el);
        return () => {
            if (ro) ro.disconnect();
            document.body.classList.remove('rts-dock-open');
            host.style.paddingBottom = prev;
        };
    }, [tapped]);
    const isTarget = !!(shown && targets.has(shown));
    const fetchGloss = async () => {
        if (!tapped) return;
        setGloss({ state: 'loading', text: '' });
        try {
            const ctl = new AbortController();
            const timer = window.setTimeout(() => ctl.abort(), 8000);
            const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&dt=bd&q=${encodeURIComponent(tapped)}`, { signal: ctl.signal });
            window.clearTimeout(timer);
            if (!r.ok) throw new Error('status');
            const j = await r.json();
            const main: string = j?.[0]?.[0]?.[0] ?? '';
            const extra: string[] = Array.isArray(j?.[1]) ? j[1].slice(0, 2).map((e: any) => (e?.[1] ?? []).slice(0, 3).join('، ')).filter(Boolean) : [];
            const all = [main, ...extra].filter(Boolean).join(' / ');
            if (!all) throw new Error('empty');
            setGloss({ state: 'ok', text: all });
        } catch {
            setGloss({ state: 'error', text: '' });
        }
    };
    const doKnow = () => {
        if (!tapped || !alt) return;
        onKnow?.(tapped, alt.ar || meaningOf(p, tapped), alt.s ?? '');
        setSavedWord(tapped);
    };

    // Load the recording before it is needed, so the press plays straight away.
    useEffect(() => { if (prefetch) warm(passageAudio); }, [passageAudio, prefetch]);
    useEffect(() => { warm(wordAudio); }, [wordAudio]);
    useEffect(() => () => { passage.current?.stop(); word.current?.stop(); }, []);

    const stopAll = () => {
        passage.current?.stop(); passage.current = null;
        word.current?.stop(); word.current = null;
        setPlaying(false); setLoading(false); setWordState('idle');
    };

    const speak = () => {
        if (playing || loading) { stopAll(); setSpeakMsg(''); return; }
        setSpeakMsg('');
        if (!passageAudio) {
            const r = phoneSpeak(p.text, 0.8);
            setSpeakMsg(r.ok ? '' : r.msg);
            return;
        }
        setLoading(true);
        passage.current = play(passageAudio,
            () => { setLoading(false); setPlaying(true); },
            () => { setPlaying(false); setLoading(false); passage.current = null; },
            () => {
                setPlaying(false); setLoading(false);
                const r = phoneSpeak(p.text, 0.8);
                setSpeakMsg(r.ok ? 'التسجيل مشتغلش، شغّلت صوت التليفون بدله.' : 'مش قادر أشغّل الصوت على المتصفح ده. جرب تفتح الصفحة في كروم.');
            });
    };

    const speakWord = (w: string) => {
        if (word.current) { word.current.stop(); word.current = null; setWordState('idle'); return; }
        setWordMsg('');
        const src = WORD_AUDIO[w] ?? WORD_AUDIO[w.toLowerCase()];
        if (!src) {
            const r = phoneSpeak(w, 0.75);
            setWordMsg(r.ok ? '' : r.msg);
            return;
        }
        setWordState('loading');
        word.current = play(src,
            () => setWordState('playing'),
            () => { setWordState('idle'); word.current = null; },
            () => {
                setWordState('idle');
                const r = phoneSpeak(w, 0.75);
                setWordMsg(r.ok ? 'التسجيل مشتغلش، سمعتك بصوت التليفون.' : 'مش قادر أشغّل نطق الكلمة على المتصفح ده. جرب كروم.');
            });
    };
    return <div className="rts-ox-card">
        <div className="rts-ox-head">
            <span className="rts-ox-title">{p.title}</span>
            <span className="rts-ox-side">
                {SENT[p.id] && <button type="button" className={shadow ? 'rts-hide is-on' : 'rts-hide'} onClick={() => { setShadow(v => !v); onTap(null); }}>{shadow ? 'اقفل الشدووينج' : 'شدووينج'}</button>}
                <button type="button" className="rts-hide" onClick={() => { setHidden(h => !h); onTap(null); }}>{hidden ? 'اظهر القطعة' : 'اخفي القطعة'}</button>
            </span>
        </div>
        <button type="button" className={playing || loading ? 'rts-listen-big is-playing' : 'rts-listen-big'} aria-pressed={playing || loading} onClick={speak}>
            <span className="rts-listen-icon" aria-hidden="true">{playing || loading ? STOP_ICON : PLAY_ICON}</span>
            <span>{playing ? 'بيقرا القطعة... دوس توقف' : loading ? 'بيجيب الصوت...' : 'اسمع القطعة'}</span>
        </button>
        {loading && <p className="rts-loading-note" role="status">لحظة، بجهّز الصوت...</p>}
        {speakMsg && <p className="rts-msg" role="status">{speakMsg}</p>}
        {hidden ? <p className="rts-hidden">القطعة مخفية. دوس "اظهر القطعة" لما تحب تقراها أو تسمعها.</p> : <>
        <p className="rts-ox-text" dir="ltr" lang="en">
            {pieces.map((piece, i) => piece.w
                ? <button
                    key={i}
                    type="button"
                    className={[targets.has(piece.w.toLowerCase()) ? 'rts-ox-word' : 'rts-ox-plain', tapped === piece.w.toLowerCase() ? 'is-on' : ''].join(' ').trim()}
                    onClick={() => onTap(tapped === piece.w.toLowerCase() ? null : piece.w.toLowerCase())}
                >{piece.w}{piece.tail}</button>
                : <span key={i}>{piece.text}</span>)}
            {inlineAr && p.targets.length > 0 && <span className="rts-inline-glosses" aria-hidden="true">{p.targets.map(t => <span key={t} className="rts-inline-gloss"><bdi dir="ltr">{t}</bdi> {meaningOf(p, t)}</span>)}</span>}
        </p>
        {shadow && <ShadowPanel p={p} />}
        {tapped && <div className="rts-dock" ref={dock}>
            <div className="rts-meaning rts-meaning-docked" role="status" aria-live="polite">
            <div className="rts-meaning-top">
                <bdi className="rts-en" dir="ltr">{shown}</bdi>
                <button type="button" className="rts-say" onClick={() => speakWord(shown as string)} aria-label={`اسمع نطق ${shown}`}>{wordState === 'loading' ? 'بيجيب الصوت...' : wordState === 'playing' ? 'بيشتغل... دوس توقف' : 'اسمع النطق'}</button>
                <button type="button" className="rts-dock-close" onClick={() => onTap(null)}>خلاص</button>
            </div>
            {wordState === 'loading' && <span className="rts-loading-note">لحظة، بجهّز الصوت...</span>}
            {wordMsg && <span className="rts-note">{wordMsg}</span>}
            {shownAr && <span className="rts-meaning-ar">{shownAr}</span>}
            {savedWord && <span className="rts-swap-note">الجملة اتحفظت في الكلمات الفرعية. الكلمة زي ما هي في القطعة وفي الأسئلة.</span>}
            {isTarget
                ? (onKnow && canKnow && <div className="rts-meaning-actions">
                    <FileButton variant="secondary" compact onClick={doKnow}>عارفها</FileButton>
                </div>)
                : <>
                    {gloss.state === 'ok' && <span className="rts-meaning-ar">{gloss.text}</span>}
                    <div className="rts-meaning-actions">
                        {shownAr && <FileButton variant="secondary" compact onClick={() => onAdd(shown as string, shownAr)}>ضيفها لكلماتي</FileButton>}
                        {!shownAr && gloss.state !== 'ok' && <FileButton variant="secondary" compact onClick={fetchGloss}>{gloss.state === 'loading' ? 'بيجيب المعنى...' : gloss.state === 'error' ? 'جرب تاني' : 'معنى من ترجمة جوجل'}</FileButton>}
                        {!shownAr && gloss.state === 'ok' && <FileButton variant="primary" compact onClick={() => onAdd(shown as string, gloss.text)}>ضيفها لكلماتي</FileButton>}
                    </div>
                    {!shownAr && gloss.state === 'idle' && <span className="rts-note">الكلمة دي مش من كلمات اليوم، ومفيش معنى محفوظ ليها.</span>}
                    {gloss.state === 'ok' && <span className="rts-note">المعنى ده من ترجمة جوجل، مش من قاموس القطع.</span>}
                    {gloss.state === 'error' && <span className="rts-note">الترجمة مجابتش معنى. جرب تاني، والكلمة مش هتتضاف من غير معنى.</span>}
                </>}
            </div>
        </div>}
        {glossary && <ul className="rts-ox-list">
            {p.targets.map(t => <li key={t}><bdi className="rts-en" dir="ltr">{t}</bdi><span className="rts-ox-ar">{meaningOf(p, t)}</span></li>)}
        </ul>}
        {qs && qs.length > 0 && <PassageQuiz qs={qs} />}
        </>}
    </div>;
}

// The review test for a 5-day block: the block's own big passages, comprehension questions on
// them, then meaning questions on the words those passages did not use. Nothing here gates the
// next days, and every retake builds a fresh set of questions.
function ReviewTest({ consol, qs, words, span, onAdd, onAddOne }: {
    consol: OxPassage[];
    qs: Record<string, ConsolQ[]>;
    words: QuizWord[];
    span: number;
    onAdd: (items: QuizWord[]) => void;
    onAddOne: (w: string, a: string) => void;
}) {
    const [picked, setPicked] = useState<Record<string, number>>({});
    const [tap, setTap] = useState<{ pid: string; word: string } | null>(null);
    const [round, setRound] = useState(0);
    const [help, setHelp] = useState(false);
    const used = new Set(consol.flatMap(p => p.targets.map(t => t.toLowerCase())));
    const rest = words.filter(w => !used.has(w.en.toLowerCase()));
    const qList = consol.flatMap(p => (qs[p.id] ?? []).map((q, i) => ({ ...q, key: p.id + ':' + i })));
    // Options are shuffled once per question, so the right one is not always first. The shuffled
    // position of the right answer is kept, so the marking and the count stay correct.
    const optOrder = useMemo(() => {
        const map: Record<string, { opts: string[]; a: number }> = {};
        consol.forEach(p => (qs[p.id] ?? []).forEach((q, i) => {
            const pairs = shuffle(q.opts.map((t, j) => ({ t, ok: j === q.a })));
            map[p.id + ':' + i] = { opts: pairs.map(x => x.t), a: pairs.findIndex(x => x.ok) };
        }));
        return map;
    }, [consol, qs, round]);
    const answered = qList.filter(q => picked[q.key] !== undefined);
    const right = qList.filter(q => picked[q.key] === (optOrder[q.key]?.a ?? q.a));
    const retake = () => { setPicked({}); setRound(r => r + 1); };
    return <>
        {consol.length > 0 && <>
            <div className="rts-help-row">
                <FileButton variant="secondary" onClick={() => setHelp(h => !h)}>شرح استخدام القطع</FileButton>
            </div>
            {help && <div className="rts-help" role="region" aria-label="شرح استخدام القطع">
                <ul className="rts-help-steps">
                    <li>١. اسمع القطعة الأول وكلماتها مخفية.</li>
                    <li>٢. اسمع القطعة تاني وافتح كلماتها.</li>
                    <li>٣. بعد كده اختبر نفسك.</li>
                </ul>
            </div>}
            <p className="rts-sub">قطع كبيرة من كلمات الأيام دي</p>
            <p className="rts-hint">قطعة طويلة فيها أغلب الكلمات اللي خدتها في الأيام دي. اقراها الأول وبعدين جاوب على أسئلتها. دوس على أي كلمة عليها خلفية تشوف معناها، والمعنى بيفضل على الشاشة لحد ما تدوس خلاص.</p>
            {consol.map(p => {
                const pq = qs[p.id] ?? [];
                return <div key={p.id}>
                    <OxCard p={p} glossary={false} prefetch={false}
                        tapped={tap && tap.pid === p.id ? tap.word : null}
                        onTap={w => setTap(w ? { pid: p.id, word: w } : null)}
                        onAdd={onAddOne} />
                    {pq.map((q, i) => {
                        const key = p.id + ':' + i;
                        const choice = picked[key];
                        return <div key={key} className="rts-exam-q" style={{ marginTop: 12 }}>
                            <span className="rts-exam-step">سؤال {i + 1} من {pq.length}</span>
                            <p className="rts-exam-word" dir="ltr" style={{ fontSize: 15, fontWeight: 600 }}>{q.q}</p>
                            <div className="rts-exam-opts">
                                {(optOrder[key]?.opts ?? q.opts).map((opt, oi) => {
                                    const isRight = oi === (optOrder[key]?.a ?? q.a);
                                    const isPicked = choice === oi;
                                    const cls = choice === undefined ? 'rts-opt' : isRight ? 'rts-opt is-right' : isPicked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                                    return <button key={opt} type="button" dir="ltr" className={cls} disabled={choice !== undefined}
                                        onClick={() => setPicked(prev => ({ ...prev, [key]: oi }))}>{opt}</button>;
                                })}
                            </div>
                        </div>;
                    })}
                </div>;
            })}
            {qList.length > 0 && <p className="rts-msg is-ok" role="status">جاوبت {answered.length} من {qList.length} سؤال، صح منهم {right.length}.</p>}
        </>}
        <p className="rts-sub">أسئلة على باقي كلمات الأيام</p>
        <ExamBlock key={'rev-' + round} words={rest.length >= 10 ? rest : words} span={span} onAdd={onAdd} />
        <div className="rts-rev-actions">
            <FileButton variant="secondary" compact onClick={retake}>امتحان تاني بأسئلة جديدة</FileButton>
        </div>
    </>;
}

function ReviewBlock({ from, to, groups, state, onMark, onAddOne, onAddUnknown, msg, consol, qs, onAddMany }: {
    from: number; to: number;
    groups: { n: number; words: { en: string; ar: string }[] }[];
    state: ReviewState;
    onMark: (w: string, kind: 'known' | 'unknown') => void;
    onAddOne: (w: string, ar: string) => void;
    onAddUnknown: () => void;
    msg: string;
    consol: OxPassage[];
    qs: Record<string, ConsolQ[]>;
    onAddMany: (items: { en: string; ar: string }[]) => void;
}) {
    const [revealed, setRevealed] = useState<string[]>([]);
    const [onlyUnknown, setOnlyUnknown] = useState(false);
    const known = new Set(state.known);
    const unknown = new Set(state.unknown);
    const words = groups.flatMap(g => g.words);
    const pct = words.length ? Math.round((known.size / words.length) * 100) : 0;
    const row = (w: { en: string; ar: string }) => {
        const open = revealed.includes(w.en);
        const isKnown = known.has(w.en);
        const isUnknown = unknown.has(w.en);
        return <div key={w.en} className={isKnown ? 'rts-rev-row is-known' : isUnknown ? 'rts-rev-row is-unknown' : 'rts-rev-row'}>
            <div className="rts-rev-line">
                <bdi className="rts-en" dir="ltr">{w.en}</bdi>
                {open
                    ? <span className="rts-ox-ar">{w.ar}</span>
                    : <button type="button" className="rts-rev-show" onClick={() => setRevealed(r => [...r, w.en])}>اعرض المعنى</button>}
            </div>
            {open && <div className="rts-rev-actions">
                <button type="button" className={isKnown ? 'rts-pill is-on' : 'rts-pill'} aria-pressed={isKnown} onClick={() => onMark(w.en, 'known')}>عرفتها</button>
                <button type="button" className={isUnknown ? 'rts-pill is-bad' : 'rts-pill'} aria-pressed={isUnknown} onClick={() => onMark(w.en, 'unknown')}>مش عارفها</button>
            </div>}
        </div>;
    };
    return <>
        <ReviewTest consol={consol} qs={qs} words={words} span={to - from + 1} onAdd={onAddMany} onAddOne={onAddOne} />
        <p className="rts-sub">راجع الكلمات واحدة واحدة</p>
        <div className="rts-rev-top">
            <span><b>عرفت {known.size}</b> من {words.length}</span>
            <span>مش عارف {unknown.size}</span>
        </div>
        <div className="rts-rev-progress" role="img" aria-label={`عرفت ${known.size} من ${words.length}`}><span style={{ width: `${pct}%` }} /></div>
        <div className="rts-rev-actions">
            {unknown.size > 0 && <FileButton variant="primary" compact onClick={onAddUnknown}>ضيف اللي مش عارفها لكلماتي ({unknown.size})</FileButton>}
            {unknown.size > 0 && <FileButton variant="secondary" compact onClick={() => setOnlyUnknown(v => !v)}>{onlyUnknown ? 'اعرض كل الكلمات' : 'اعرض اللي مش عارفها بس'}</FileButton>}
        </div>
        {msg && <p className="rts-msg is-ok" role="status">{msg}</p>}
        <p className="rts-hint">اضغط "اعرض المعنى" على كل كلمة. لو عرفتها اضغط عرفتها، ولو نسيتها اضغط مش عارفها عشان ترجعها لكلماتي.</p>
        {groups.map(g => {
            const items = onlyUnknown ? g.words.filter(w => unknown.has(w.en)) : g.words;
            if (!items.length) return null;
            return <div key={g.n} className="rts-rev-group-wrap">
                <p className="rts-rev-group">يوم {g.n} · {g.words.length} كلمة</p>
                <div className="rts-rev-list">{items.map(row)}</div>
            </div>;
        })}
    </>;
}

type QuizWord = { en: string; ar: string };
type QuizQ = { en: string; ar: string; options: string[] };

function shuffle<T>(list: T[]): T[] {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

function buildQuiz(words: QuizWord[], count: number): QuizQ[] {
    const pool = words.filter(w => w.en && w.ar);
    if (pool.length < 4) return [];
    return shuffle(pool).slice(0, Math.min(count, pool.length)).map(q => {
        const others = shuffle(pool.filter(w => w.ar !== q.ar)).slice(0, 3).map(w => w.ar);
        return { en: q.en, ar: q.ar, options: shuffle([q.ar, ...others]) };
    });
}

function ExamBlock({ words, span, onAdd }: { words: QuizWord[]; span: number; onAdd: (items: QuizWord[]) => void }) {
    const count = span >= MONTH_DAYS ? 20 : 10;
    const [quiz, setQuiz] = useState<QuizQ[]>(() => buildQuiz(words, count));
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [answers, setAnswers] = useState<{ en: string; ar: string; ok: boolean }[]>([]);
    const [added, setAdded] = useState('');
    if (!quiz.length) return null;
    const q = quiz[step];
    const finished = step >= quiz.length;
    const wrong = answers.filter(a => !a.ok);
    const restart = () => { setQuiz(buildQuiz(words, count)); setStep(0); setChoice(null); setAnswers([]); setAdded(''); };
    const pick = (opt: string) => {
        if (choice) return;
        setChoice(opt);
        setAnswers(a => [...a, { en: q.en, ar: q.ar, ok: opt === q.ar }]);
    };
    return <div className="rts-exam">
        <div className="rts-exam-head">
            <span className="rts-exam-title">امتحان على {span} يوم</span>
            <span className="rts-exam-count">{quiz.length} أسئلة</span>
        </div>
        {finished
            ? <>
                <p className="rts-exam-score">جبت <b>{quiz.length - wrong.length}</b> من {quiz.length}، ودي <b>{Math.round(((quiz.length - wrong.length) / quiz.length) * 100)}%</b></p>
                {wrong.length > 0
                    ? <>
                        <p className="rts-hint">الكلمات اللي غلطت فيها:</p>
                        <div className="rts-rev-list">
                            {wrong.map(a => <div key={a.en} className="rts-rev-row is-unknown">
                                <div className="rts-rev-line"><bdi className="rts-en" dir="ltr">{a.en}</bdi><span className="rts-ox-ar">{a.ar}</span></div>
                            </div>)}
                        </div>
                        <div className="rts-rev-actions">
                            <FileButton variant="primary" compact onClick={() => { onAdd(wrong.map(a => ({ en: a.en, ar: a.ar }))); setAdded('ضفتهم لكلماتي.'); }}>ضيف الغلط لكلماتي ({wrong.length})</FileButton>
                            <FileButton variant="secondary" compact onClick={restart}>امتحان تاني</FileButton>
                        </div>
                        {added && <p className="rts-msg is-ok" role="status">{added}</p>}
                    </>
                    : <>
                        <p className="rts-hint">كلهم صح. جرب امتحان تاني بعد شوية عشان تتأكد إنها مش حفظ لحظي.</p>
                        <div className="rts-rev-actions"><FileButton variant="secondary" compact onClick={restart}>امتحان تاني</FileButton></div>
                    </>}
            </>
            : <>
                <p className="rts-hint">تطلعلك كلمة إنجليزي، تختار معناها من ٤. اختار من غير ما ترجع للقطع.</p>
                <div className="rts-exam-q">
                    <span className="rts-exam-step">سؤال {step + 1} من {quiz.length}</span>
                    <bdi className="rts-exam-word" dir="ltr">{q.en}</bdi>
                    <div className="rts-exam-opts">
                        {q.options.map(opt => {
                            const picked = choice === opt;
                            const isRight = opt === q.ar;
                            const cls = !choice ? 'rts-opt' : isRight ? 'rts-opt is-right' : picked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                            return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => pick(opt)}>{opt}</button>;
                        })}
                    </div>
                </div>
                {choice && <div className="rts-rev-actions">
                    <FileButton variant="primary" compact onClick={() => { setChoice(null); setStep(s => s + 1); }}>{step + 1 === quiz.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton>
                </div>}
            </>}
    </div>;
}

// The words before a level's starting point: every earlier level in full, plus the days of
// the level itself that come before the day he started on. Start at day 1 of A1 and there is
// nothing earlier; start mid-B1 and it is A1, A2 and the first days of B1.
type Part = { level: Level; days: number[] };

function earlierParts(l: Level, oxDay: number): Part[] {
    const out: Part[] = [];
    for (const e of LEVEL_ORDER.slice(0, LEVEL_ORDER.indexOf(l))) out.push({ level: e, days: TRACKS[e].map(d => d.n) });
    const start = Math.max(1, Math.min(Math.round(oxDay || 1), TRACKS[l].length + 1));
    const own = TRACKS[l].map(d => d.n).filter(n => n < start);
    if (own.length) out.push({ level: l, days: own });
    return out;
}

function partWords(p: Part): number {
    const set = new Set(p.days);
    return TRACKS[p.level].filter(d => set.has(d.n)).reduce((n, d) => n + d.passages.reduce((m, q) => m + q.targets.length, 0), 0);
}

function partsWords(parts: Part[]): number {
    return parts.reduce((n, p) => n + partWords(p), 0);
}

function partsPool(parts: Part[]): QuizWord[] {
    return parts.flatMap(p => {
        const set = new Set(p.days);
        return TRACKS[p.level].filter(d => set.has(d.n)).flatMap(d => d.passages.flatMap(q => q.targets.map(t => ({ en: t, ar: meaningOf(q, t) }))));
    });
}

function partsLabel(parts: Part[]): string {
    return parts.map(p => p.days.length >= TRACKS[p.level].length ? p.level : `أول ${p.days.length} يوم من ${p.level}`).join(' و ');
}

// Claim the earlier words (counted by choice) or earn them: 25 questions from that material
// only, 80% to pass, retries unlimited. Nothing is counted until one of the two happens.
const CARRY_QUESTIONS = 25;
const HALF_QUESTIONS = 15;
const LEVEL_QUESTIONS = 25;
const CUM_QUESTIONS = 30;
const CARRY_PASS = 0.8;

function CarryBlock({ parts, carry, onChoice, onTest, onLater }: { parts: Part[]; carry?: Carry; onChoice: () => void; onTest: (score: number, total: number) => void; onLater: () => void }) {
    const pool = useMemo(() => partsPool(parts), [JSON.stringify(parts)]);
    const [testing, setTesting] = useState(false);
    const [quiz, setQuiz] = useState<QuizQ[]>([]);
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [wrong, setWrong] = useState(0);
    const names = partsLabel(parts);
    const total = partsWords(parts);
    const need = Math.ceil(CARRY_QUESTIONS * CARRY_PASS);
    const start = () => { setQuiz(buildQuiz(pool, CARRY_QUESTIONS)); setStep(0); setChoice(null); setWrong(0); setTesting(true); };

    if (testing && quiz.length) {
        const q = quiz[step];
        const finished = step >= quiz.length;
        const score = quiz.length - wrong;
        const passed = score >= Math.ceil(quiz.length * CARRY_PASS);
        return <div className="rts-carry is-test">
            <div className="rts-exam-head">
                <span className="rts-exam-title">اختبار: {names}</span>
                <span className="rts-exam-count">{quiz.length} سؤال · النجاح {need} من {quiz.length}</span>
            </div>
            {finished
                ? <>
                    <p className="rts-exam-score">جبت <b>{score}</b> من {quiz.length}، ودي <b>{Math.round((score / quiz.length) * 100)}%</b></p>
                    <p className="rts-hint">{passed
                        ? 'عدّيت الاختبار، فالكلمات دي اتحسبت في العدّاد على إنها متعلمة.'
                        : `محتاج ${need} من ${quiz.length} عشان تتحسب. لسه متحسبتش، وجرب تاني براحتك.`}</p>
                    <div className="rts-carry-actions">
                        {passed
                            ? <FileButton variant="primary" onClick={() => { setTesting(false); onTest(score, quiz.length); }}>احسب الكلمات دي</FileButton>
                            : <FileButton variant="primary" onClick={start}>جرب تاني ({quiz.length} سؤال جديد)</FileButton>}
                        {!passed && <FileButton variant="secondary" onClick={() => setTesting(false)}>سيبها دلوقتي</FileButton>}
                    </div>
                </>
                : <>
                    <div className="rts-exam-q">
                        <span className="rts-exam-step">سؤال {step + 1} من {quiz.length}</span>
                        <bdi className="rts-exam-word" dir="ltr">{q.en}</bdi>
                        <div className="rts-exam-opts">
                            {q.options.map(opt => {
                                const picked = choice === opt;
                                const isRight = opt === q.ar;
                                const cls = !choice ? 'rts-opt' : isRight ? 'rts-opt is-right' : picked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                                return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => { if (choice) return; setChoice(opt); if (opt !== q.ar) setWrong(w => w + 1); }}>{opt}</button>;
                            })}
                        </div>
                    </div>
                    {choice && <div className="rts-carry-actions">
                        <FileButton variant="primary" onClick={() => { setChoice(null); setStep(s => s + 1); }}>{step + 1 === quiz.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton>
                        <FileButton variant="secondary" onClick={() => setTesting(false)}>سيبها دلوقتي</FileButton>
                    </div>}
                </>}
        </div>;
    }

    if (carry) return <div className="rts-carry is-done">
        <p className="rts-carry-head">{names}: <span className={carry.how === 'choice' ? 'rts-tag is-choice' : 'rts-tag is-test'}>{carry.how === 'choice' ? 'محسوبة بالاختيار' : 'محسوبة بالاختبار'}</span></p>
        <p className="rts-hint">{carry.how === 'choice'
            ? `${total} كلمة ضفتها من غير ما تذاكرها، فالعدّاد بيعرضها على إنها محسوبة بالاختيار ومش مذاكرة.`
            : `عدّيت اختبار ${carry.total} سؤال بنتيجة ${carry.score} من ${carry.total} (${Math.round((carry.score / carry.total) * 100)}%)، فـ${total} كلمة اتحسبت.`}</p>
        {carry.how === 'choice' && <div className="rts-carry-actions"><FileButton variant="secondary" onClick={start}>اختبر نفسك فيها بدل كده</FileButton></div>}
    </div>;

    return <div className="rts-carry">
        <p className="rts-carry-head">{names} لسه مش محسوبة</p>
        <p className="rts-hint">الكلمات اللي قبل نقطة بدايتك ({total} كلمة) مش في العدّاد. تقدر تضيفها لكلماتك على طول، أو تختبر نفسك فيها الأول.</p>
        <div className="rts-carry-actions">
            <FileButton variant="secondary" onClick={onChoice}>ضيف الـ{total} كلمة لكلماتي</FileButton>
            <FileButton variant="primary" onClick={start}>اختبرني فيهم ({CARRY_QUESTIONS} سؤال)</FileButton>
            <FileButton variant="secondary" onClick={onLater}>بعدين</FileButton>
        </div>
    </div>;
}

// One test behind a gate. Every attempt builds a fresh sample, so coming back gives a
// different test. 80% passes; a fail leaves him where he is with a retry.
function TestGate({ title, words, count, onPass }: { title: string; words: QuizWord[]; count: number; onPass: () => void }) {
    const [quiz, setQuiz] = useState<QuizQ[]>(() => buildQuiz(words, count));
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [wrong, setWrong] = useState(0);
    if (!quiz.length) return null;
    const need = Math.ceil(quiz.length * CARRY_PASS);
    const q = quiz[step];
    const finished = step >= quiz.length;
    const score = quiz.length - wrong;
    const passed = score >= need;
    const restart = () => { setQuiz(buildQuiz(words, count)); setStep(0); setChoice(null); setWrong(0); };
    return <div className="rts-exam">
        <div className="rts-exam-head">
            <span className="rts-exam-title">{title}</span>
            <span className="rts-exam-count">{quiz.length} سؤال · النجاح {need} من {quiz.length}</span>
        </div>
        {finished
            ? <>
                <p className="rts-exam-score">جبت <b>{score}</b> من {quiz.length}، ودي <b>{Math.round((score / quiz.length) * 100)}%</b></p>
                <p className="rts-hint">{passed ? 'عدّيت الاختبار.' : `محتاج ${need} من ${quiz.length}. لسه في مكانك، وجرب تاني بأسئلة جديدة.`}</p>
                <div className="rts-rev-actions">
                    {passed
                        ? <FileButton variant="primary" onClick={onPass}>كمّل</FileButton>
                        : <FileButton variant="primary" onClick={restart}>جرب تاني ({quiz.length} سؤال جديد)</FileButton>}
                </div>
            </>
            : <>
                <div className="rts-exam-q">
                    <span className="rts-exam-step">سؤال {step + 1} من {quiz.length}</span>
                    <bdi className="rts-exam-word" dir="ltr">{q.en}</bdi>
                    <div className="rts-exam-opts">
                        {q.options.map(opt => {
                            const picked = choice === opt;
                            const isRight = opt === q.ar;
                            const cls = !choice ? 'rts-opt' : isRight ? 'rts-opt is-right' : picked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                            return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => { if (choice) return; setChoice(opt); if (opt !== q.ar) setWrong(w => w + 1); }}>{opt}</button>;
                        })}
                    </div>
                </div>
                {choice && <div className="rts-rev-actions"><FileButton variant="primary" onClick={() => { setChoice(null); setStep(s => s + 1); }}>{step + 1 === quiz.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton></div>}
            </>}
    </div>;
}

// Sign-in and sync for the whole page. Signed out, progress lives in the browser only and the
// page works exactly as before; signed in, the same progress is also kept in the account.
type Cloud = {
    ready: boolean;
    busy: boolean;
    uid: string | null;
    email: string | null;
    error: string;
    checking: boolean;
    skipped: boolean;
    signIn: () => void;
    skip: () => void;
    emailAuth: (email: string, password: string, create: boolean) => Promise<string>;
    phoneSend: (number: string) => Promise<string>;
    phoneVerify: (code: string) => Promise<string>;
    signOut: () => void;
};

// The page runs in two places: the published site, and the File preview, which serves every
// build from a fresh *.instinctusercontent.com address. Google sign-in only accepts an address
// registered in the project, so the preview keeps the local-only flow and says where the account
// features live, instead of opening a window that cannot finish.
const CAN_SIGN_IN = typeof location === 'undefined' ? false : !/(^|\.)instinctusercontent\.com$/i.test(location.hostname);

type Store = {
    data: Data;
    setData: (next: Data | ((d: Data) => Data)) => void;
    setLevel: (level: Level | null, startDay?: number) => void;
    saved: { ready: boolean };
    all: Record<Level, Data>;
    setCarry: (l: Level, carry: Carry | undefined, later?: boolean) => void;
    cloud: Cloud;
};

// The host saves one small value per key (about 16KB each), so each level track keeps its
// own keys: switching level never writes over another level's progress.
type Core = { next: number; oxDay: number; sel: string; days: Record<string, number[]>; doneDays: number[]; autoDays: number[]; mid?: boolean; startedAt?: string; finishedAt?: string; carry?: Carry; carryLater?: boolean; tests?: Tests };
const EMPTY_CORE: Core = { next: 1, oxDay: 1, sel: 'd1', days: {}, doneDays: [], autoDays: [] };

function useLevelStore(lv: Level) {
    const pre = 'rts.v2.' + lv + '.';
    const [core, setCore, sCore] = useLocalState<Core>(pre + 'core', EMPTY_CORE);
    // A fixed number of chunk keys is part of the saved format: always CHUNKS hooks, in order, so
    // word 201 lands in the same key on every load. Keys 0-3 are the ones earlier versions wrote,
    // so progress saved before this change reads back exactly as it was; the rest start empty.
    const chunks: Word[][] = [];
    const setters: any[] = [];
    let chunksReady = true;
    for (let i = 0; i < CHUNKS; i++) {
        const [value, setValue, meta] = useLocalState<Word[]>(pre + 'words.' + i, []) as any;
        chunks.push(value as Word[]);
        setters.push(setValue);
        chunksReady = chunksReady && !!(meta && meta.ready);
    }
    const [known, setKnown, kK] = useLocalState<string[]>(pre + 'known', []);
    const [review, setReview, kR] = useLocalState<Record<string, ReviewState>>(pre + 'review', {});
    const data: Data = {
        next: core?.next ?? 1,
        oxDay: core?.oxDay ?? 1,
        sel: core?.sel ?? 'd1',
        days: core?.days ?? {},
        doneDays: core?.doneDays ?? [],
        autoDays: core?.autoDays ?? [],
        mid: core?.mid,
        startedAt: core?.startedAt,
        finishedAt: core?.finishedAt,
        words: chunks.flatMap(x => (Array.isArray(x) ? x : [])),
        known: Array.isArray(known) ? known : [],
        review: review && typeof review === 'object' ? review : {},
        carry: core?.carry,
        carryLater: core?.carryLater,
        tests: core?.tests,
    };
    const ref = useRef(data);
    ref.current = data;
    const setData = (next: Data | ((d: Data) => Data)) => {
        const d = typeof next === 'function' ? (next as (x: Data) => Data)(ref.current) : next;
        ref.current = d;
        const list = d.words ?? [];
        for (let i = 0; i < CHUNKS; i++) (setters[i] as any)(list.slice(i * WORD_CHUNK, (i + 1) * WORD_CHUNK));
        setKnown(d.known ?? []);
        setReview(d.review ?? {});
        setCore({ next: d.next, oxDay: d.oxDay, sel: d.sel, days: d.days ?? {}, doneDays: d.doneDays ?? [], autoDays: d.autoDays ?? [], mid: d.mid, startedAt: d.startedAt, finishedAt: d.finishedAt, carry: d.carry, carryLater: d.carryLater, tests: d.tests });
    };
    const ready = !!(sCore.ready && chunksReady && kK.ready && kR.ready);
    return { data, setData, ready };
}

function HostStore({ render }: { render: (store: Store) => React.ReactElement }) {
    const [ui, setUi, sUi] = useLocalState<{ level: Level | null }>('rts.v2.ui', { level: null });
    const a1 = useLevelStore('A1');
    const a2 = useLevelStore('A2');
    const b1 = useLevelStore('B1');
    const b2 = useLevelStore('B2');
    const c1 = useLevelStore('C1');
    const byLevel = { A1: a1, A2: a2, B1: b1, B2: b2, C1: c1 };
    // The chosen level is held in React state so the screen changes on the tap itself; the
    // saved value only decides what the page opens on next time.
    const [level, setLevelState] = useState<Level | null>(null);
    const pulled = useRef(false);
    useEffect(() => {
        if (pulled.current || !sUi.ready) return;
        pulled.current = true;
        const l = ui && ui.level;
        if (l && LEVEL_ORDER.indexOf(l as Level) >= 0) setLevelState(l as Level);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sUi.ready]);
    const active = level ? byLevel[level] : b1;
    const setData = (next: Data | ((d: Data) => Data)) => { if (level) active.setData(next); };
    const setLevel = (l: Level | null, startDay?: number) => {
        setLevelState(l);
        setUi({ level: l });
        if (l) byLevel[l].setData(d => startDay
            ? { ...d, sel: 'd' + startDay, oxDay: startDay, mid: startDay > 1, startedAt: d.startedAt || cairoToday().key }
            : { ...d, startedAt: d.startedAt || cairoToday().key });
    };
    const data: Data = { ...active.data, level };
    const saved = { ready: !!(sUi.ready && active.ready) };
    const all = { A1: a1.data, A2: a2.data, B1: b1.data, B2: b2.data, C1: c1.data };
    const setCarry = (l: Level, carry: Carry | undefined, later?: boolean) => {
        byLevel[l].setData(d => ({ ...d, carry, carryLater: later }));
    };

    // ---- account: Google sign-in, and the account copy of the progress ----
    const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const [whoPref, setWhoPref, sWho] = useLocalState<{ uid?: string; email?: string }>('rts.v2.signin.who', {});
    const [skipPref, setSkipPref] = useLocalState<{ v?: boolean }>('rts.v2.signin.skip', {});
    const [acct, setAcct] = useState<{ busy: boolean; uid: string | null; email: string | null; error: string }>({ busy: false, uid: null, email: null, error: '' });
    const fbRef = useRef<Fb | null>(null);
    const uidRef = useRef<string | null>(null);
    const syncOn = useRef(false);
    const mergedFor = useRef('');
    const booted = useRef(false);
    const timers = useRef<Record<string, any>>({});
    const written = useRef<Record<string, string>>({});
    const levelsRef = useRef(byLevel);
    levelsRef.current = byLevel;
    const uiRef = useRef(ui);
    uiRef.current = ui;

    const writeLevel = (lv: Level) => {
        const fb = fbRef.current;
        const uid = uidRef.current;
        if (!fb || !uid) return;
        const payload = cloudPayload(levelsRef.current[lv].data);
        const sig = JSON.stringify(payload);
        if (sig === written.current[lv]) return;
        written.current[lv] = sig;
        fb.setDoc(fb.doc(fb.db, 'users', uid, 'levels', lv), payload).catch((e: any) => {
            written.current[lv] = '';
            console.warn('rts-sync-failed', lv, e && (e.code || e.message));
        });
    };
    const queueWrite = (lv: Level) => {
        if (!syncOn.current) return;
        clearTimeout(timers.current[lv]);
        timers.current[lv] = setTimeout(() => writeLevel(lv), 1500);
    };

    const startSync = async (fb: Fb, user: any) => {
        const uid = user.uid;
        uidRef.current = uid;
        if (mergedFor.current !== uid) {
            mergedFor.current = uid;
            for (const lv of LEVELS) {
                try {
                    const snap = await fb.getDoc(fb.doc(fb.db, 'users', uid, 'levels', lv));
                    if (snap.exists()) byLevel[lv].setData((d: Data) => mergeData(d, snap.data()));
                } catch (e: any) {
                    console.warn('rts-pull-failed', lv, e && (e.code || e.message));
                }
            }
        }
        syncOn.current = true;
        setWhoPref({ uid, email: user.email || '' });
        setAcct({ busy: false, uid, email: user.email || '', error: '' });
        LEVELS.forEach(lv => { written.current[lv] = ''; queueWrite(lv); });
    };

    // Loads the SDK once and keeps one auth listener for the life of the page, so both the
    // Google button and the email form land in the same place: startSync.
    const prepare = async (): Promise<Fb | null> => {
        let fb: Fb;
        try {
            fb = await loadFirebase();
        } catch {
            setAcct(c => ({ ...c, busy: false, error: 'مش قادر أوصل لخدمة تسجيل الدخول دلوقتي. جرب تاني.' }));
            return null;
        }
        fbRef.current = fb;
        if (!fb.__wired) {
            fb.__wired = true;
            fb.onAuthStateChanged(fb.auth, (user: any) => {
                if (user) startSync(fb, user);
                else {
                    syncOn.current = false;
                    uidRef.current = null;
                    mergedFor.current = '';
                    setAcct({ busy: false, uid: null, email: null, error: '' });
                }
            });
        }
        return fb;
    };

    // Email and password, either an existing account or a new one. The messages are written for
    // the two mistakes that actually happen: a wrong password, and an address already in use.
    const emailAuth = async (email: string, password: string, create: boolean): Promise<string> => {
        setAcct(c => ({ ...c, busy: true, error: '' }));
        const fb = await prepare();
        if (!fb) return 'offline';
        try {
            if (create) await fb.createUserWithEmailAndPassword(fb.auth, email.trim(), password);
            else await fb.signInWithEmailAndPassword(fb.auth, email.trim(), password);
            return '';
        } catch (e: any) {
            const code = (e && (e.code || '')) || '';
            const msg = code === 'auth/email-already-in-use'
                ? 'الإيميل ده معمول عليه حساب قبل كده. اعمل دخول بدل ما تعمل حساب جديد.'
                : code === 'auth/weak-password'
                    ? 'الباسورد لازم 6 حروف أو أرقام على الأقل.'
                    : code === 'auth/invalid-email'
                        ? 'الإيميل مش مكتوب صح.'
                        : code === 'auth/too-many-requests'
                            ? 'محاولات كتير على نفس الحساب. استنى شوية وجرب تاني.'
                            : code === 'auth/operation-not-allowed'
                                ? 'الدخول بالإيميل مش مفعّل دلوقتي. جرب بجوجل.'
                                : code === 'auth/network-request-failed'
                                    ? 'النت واقع. جرب تاني.'
                                    : 'الإيميل أو الباسورد غلط. جرب تاني.';
            setAcct(c => ({ ...c, busy: false, error: msg }));
            return msg;
        }
    };

    const boot = async (interactive: boolean) => {
        setAcct(c => ({ ...c, busy: true, error: '' }));
        const fb = await prepare();
        if (!fb || !interactive) return;
        try {
            const provider = new fb.GoogleAuthProvider();
            provider.setCustomParameters({ prompt: 'select_account' });
            await fb.signInWithPopup(fb.auth, provider);
        } catch (e: any) {
            const code = (e && (e.code || '')) || '';
            const msg = code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request'
                ? 'قفلت نافذة جوجل قبل ما تخلص. جرب تاني، أو كمّل بـ بعدين.'
                : code === 'auth/popup-blocked'
                    ? 'المتصفح منع نافذة جوجل. افتح الصفحة في تاب لوحدها وجرب تاني، أو كمّل بـ بعدين.'
                    : code === 'auth/unauthorized-domain'
                        ? 'الدومين اللي فاتح منه الصفحة مش متسجل في إعدادات جوجل. جرب من لينك الصفحة الأساسي، أو كمّل بـ بعدين.'
                        : 'تسجيل الدخول مقفش. جرب تاني، أو كمّل بـ بعدين.';
            setAcct(c => ({ ...c, busy: false, error: msg }));
        }
    };

    useEffect(() => {
        if (booted.current || !sWho.ready || !whoPref || !whoPref.uid) return;
        booted.current = true;
        boot(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sWho.ready]);

    useEffect(() => {
        LEVELS.forEach(lv => queueWrite(lv));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [a1.data, a2.data, b1.data, b2.data]);

    useEffect(() => {
        if (!syncOn.current) return;
        const t = setTimeout(() => {
            const fb = fbRef.current;
            const uid = uidRef.current;
            if (!fb || !uid) return;
            fb.setDoc(fb.doc(fb.db, 'users', uid), { level: (uiRef.current && uiRef.current.level) || null, updatedAt: Date.now() }).catch(() => {});
        }, 1500);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ui]);

    // Phone sign-in: an SMS code with an invisible reCAPTCHA behind it. The verifier is built on
    // the first send and kept, because Firebase wants the same one for the retry of a code.
    const phoneConfirm = useRef<any>(null);
    const phoneVerifier = useRef<any>(null);
    const phoneError = (code: string) => code === 'auth/billing-not-enabled'
        ? 'الدخول بالرقم محتاج المشروع يكون على خطة Blaze بحساب فاتورة. الرسالة مش هتتبعت قبل كده.'
        : code === 'auth/invalid-phone-number'
            ? 'الرقم مش مكتوب صح. اكتبه بالكود الدولي، مثل +201234567890.'
            : code === 'auth/invalid-verification-code'
                ? 'الكود غلط. جرب تاني.'
                : code === 'auth/code-expired'
                    ? 'الكود خلص وقته. اطلب كود جديد.'
                    : code === 'auth/too-many-requests'
                        ? 'محاولات كتير. استنى شوية وجرب تاني.'
                        : code === 'auth/quota-exceeded'
                            ? 'حد الرسايل خلص دلوقتي. جرب تاني بعد شوية.'
                            : code === 'auth/operation-not-allowed'
                                ? 'الدخول بالرقم مش مفعّل دلوقتي.'
                                : code === 'auth/captcha-check-failed'
                                    ? 'التحقق الأمني مقفش. جرب تاني.'
                                    : code === 'auth/network-request-failed'
                                        ? 'النت واقع. جرب تاني.'
                                        : 'مقدرتش أكمل بالرقم دلوقتي. جرب تاني.';
    const phoneSend = async (number: string): Promise<string> => {
        setAcct(c => ({ ...c, busy: true, error: '' }));
        const fb = await prepare();
        if (!fb) return 'offline';
        try {
            if (!phoneVerifier.current) {
                phoneVerifier.current = new fb.RecaptchaVerifier(fb.auth, 'rts-recaptcha', { size: 'invisible' });
            }
            phoneConfirm.current = await fb.signInWithPhoneNumber(fb.auth, number, phoneVerifier.current);
            return '';
        } catch (e: any) {
            const code = (e && (e.code || '')) || '';
            const msg = phoneError(code);
            phoneVerifier.current = null;
            setAcct(c => ({ ...c, busy: false, error: msg }));
            return msg;
        }
    };
    const phoneVerify = async (code: string): Promise<string> => {
        setAcct(c => ({ ...c, busy: true, error: '' }));
        if (!phoneConfirm.current) {
            const msg = 'اطلب كود جديد الأول.';
            setAcct(c => ({ ...c, busy: false, error: msg }));
            return msg;
        }
        try {
            await phoneConfirm.current.confirm(code.trim());
            return '';
        } catch (e: any) {
            const ec = (e && (e.code || '')) || '';
            const msg = phoneError(ec);
            setAcct(c => ({ ...c, busy: false, error: msg }));
            return msg;
        }
    };

    const cloud: Cloud = {
        ready: true,
        busy: acct.busy,
        uid: acct.uid,
        email: acct.email,
        error: acct.error,
        checking: !sWho.ready || (!!(whoPref && whoPref.uid) && !acct.uid && !acct.error),
        skipped: !!(skipPref && skipPref.v),
        signIn: () => { setSkipPref({ v: false }); boot(true); },
        skip: () => { setSkipPref({ v: true }); setAcct(c => ({ ...c, error: '' })); },
        emailAuth,
        phoneSend,
        phoneVerify,
        signOut: () => {
            const fb = fbRef.current;
            syncOn.current = false;
            uidRef.current = null;
            mergedFor.current = '';
            setWhoPref({});
            setAcct({ busy: false, uid: null, email: null, error: '' });
            if (fb) { try { fb.signOut(fb.auth); } catch { /* already out */ } }
        },
    };

    return render({ data, setData, setLevel, saved, all, setCarry, cloud });
}

function MemoryStore({ render }: { render: (store: Store) => React.ReactElement }) {
    const [data, setData] = useState<Data>(EMPTY);
    const saved = useRef({ ready: true });
    const setLevel = (l: Level | null, startDay?: number) => setData(d => ({ ...d, level: l, sel: l && startDay ? 'd' + startDay : d.sel, oxDay: startDay ?? d.oxDay, mid: !!startDay && startDay > 1 }));
    const all = { A1: data, A2: data, B1: data, B2: data, C1: data };
    const cloud: Cloud = { ready: true, busy: false, uid: null, email: null, error: '', checking: false, skipped: true, signIn: () => {}, skip: () => {}, emailAuth: async () => '', phoneSend: async () => '', phoneVerify: async () => '', signOut: () => {} };
    return render({ data, setData, saved: saved.current, setLevel, all, setCarry: () => {}, cloud });
}

// If the host's storage hook throws (blocked storage in an in-app browser, or a missing API),
// the page still starts: it falls back to memory and keeps working for this visit.
class StoreBoundary extends React.Component<{ fallback: () => React.ReactElement; children: React.ReactNode }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch(e: any) { console.error('rts-store-fallback', e && (e.stack || e.message || String(e))); }
    render() { return this.state.failed ? this.props.fallback() : this.props.children; }
}

// One small line at the foot of every screen: his developer contact, with the address as a
// mailto link so a tap opens the mail app. The wording is his own, kept as he wrote it.
function DevFooter() {
    return <p className="rts-dev-footer" dir="rtl">
        <span>لو عندك مشكله او استفسار بخصوص الصفحه تواصل مع المطور </span>
        <a href="mailto:ahmedamrhassan38@gmail.com" dir="ltr">ahmedamrhassan38@gmail.com</a>
    </p>;
}

export function App() {
    return (
        <StoreBoundary fallback={() => <MemoryStore render={s => <><AppInner store={s} /><DevFooter /></>} />}>
            <HostStore render={s => <><AppInner store={s} /><DevFooter /></>} />
        </StoreBoundary>
    );
}


const NEXT_LEVEL: Record<Level, Level | null> = { A1: 'A2', A2: 'B1', B1: 'B2', B2: 'C1', C1: null };

function daysBetween(a: string, b: string): number {
    const d1 = new Date(a + 'T00:00:00').getTime();
    const d2 = new Date(b + 'T00:00:00').getTime();
    if (!isFinite(d1) || !isFinite(d2)) return 1;
    return Math.max(1, Math.round((d2 - d1) / 86400000) + 1);
}

// One switch for the whole page: stop the background audio prefetch. It is remembered per
// browser, and with it on the clips arrive only when he taps to play.
function AudioToggle({ off, onToggle }: { off: boolean; onToggle: () => void }) {
    return <div className="rts-audio-toggle">
        <span className="rts-audio-toggle-label">إيقاف تحميل الأصوات</span>
        <button type="button" role="switch" aria-checked={off} aria-label="إيقاف تحميل الأصوات" className={off ? 'rts-switch is-on' : 'rts-switch'} onClick={onToggle}>
            <span className="rts-switch-knob" aria-hidden="true" />
        </button>
        <span className="rts-audio-toggle-state">{off ? 'الأصوات بتيجي وقت ما تدوس بس' : 'بيحمّل الأصوات في الخلفية'}</span>
    </div>;
}

function LevelDone({ level, days, words, ownWords, startedAt, finishedAt, onNext }: { level: Level; days: number; words: number; ownWords: number; startedAt?: string; finishedAt?: string; onNext: (l: Level) => void }) {
    const next = NEXT_LEVEL[level];
    const span = startedAt && finishedAt ? daysBetween(startedAt, finishedAt) : 0;
    const when = span > 0 ? `في ${span} ${span === 1 ? 'يوم' : span === 2 ? 'يومين' : span <= 10 ? 'أيام' : 'يوم'}` : '';
    return <div className="rts-done-card">
        <p className="rts-done-hero">مبروك يا بطل، قدرت تخلص المستوى {lvlName(level)}{when ? ' ' + when : ''}، وانت دلوقتي جاهز تدخل المستوى اللي بعده.</p>
        <div className="rts-done-nums">
            <Stat value={String(words)} label="كلمة عدّت عليك" />
            <Stat value={String(days)} label="يوم خلصتهم" />
            {span > 0 && <Stat value={String(span)} label="يوم من البداية" />}
        </div>
        <p className="rts-done-extra">{ownWords > 0 ? `من عندك: ${ownWords} كلمة زيادة على القايمة الأساسية.` : 'لسه مضفتش كلمات من عندك. أي كلمة تضيفها هتظهر هنا لوحدها.'}</p>
        {next
            ? <div className="rts-level-actions"><FileButton variant="primary" compact onClick={() => onNext(next)}>ابدأ مستوى {lvlName(next)}</FileButton></div>
            : <p className="rts-done-hero">خلصت كل المستويات اللي عندنا، ودي قايمة أكسفورد 5000 كلها.</p>}
    </div>;
}

// A level is split into two halves at a day boundary; this is the first day of the second
// half, which is also the day the "من النص" start opens on.
function midDay(l: Level): number {
    const info = LEVEL_INFO[l];
    // A level that was merged from two parts keeps its own boundary (B2: days 1-20, then 21-45).
    return info.split ?? Math.max(1, Math.ceil(info.days / 2) + 1);
}


// ---- the quick review offered before a fresh start ----
// The stretch of study that sits right before the starting point he picked: the first half of the
// same level when he starts from the middle, otherwise the second half of the level before it.
// A1 from the very first day has nothing before it, so no review is offered there.
type Seg = { level: Level; label: string; days: number[] };

function segDays(l: Level, from: number, to: number): number[] {
    return TRACKS[l].map(d => d.n).filter(n => n >= from && n <= to);
}

function prevSegment(l: Level, startDay?: number): Seg | null {
    const mid = midDay(l);
    if (startDay && startDay > 1) {
        return { level: l, label: `النص الأول من ${l}`, days: segDays(l, 1, Math.min(mid - 1, TRACKS[l].length)) };
    }
    const idx = LEVEL_ORDER.indexOf(l);
    if (idx <= 0) return null;
    const prev = LEVEL_ORDER[idx - 1];
    return { level: prev, label: `النص التاني من ${prev}`, days: segDays(prev, midDay(prev), TRACKS[prev].length) };
}

function segWords(seg: Seg): QuizWord[] {
    const set = new Set(seg.days);
    return TRACKS[seg.level]
        .filter(d => set.has(d.n))
        .flatMap(d => d.passages.flatMap(p => p.targets.map(t => ({ en: t, ar: meaningOf(p, t) }))));
}

// Every word of the stretch, in importance order: the ones he marked مش عارفها first, most-marked
// first, then the rest in the order the track teaches them. No cap, so the review covers the whole
// half-level rather than a sample of it.
function rankWords(words: QuizWord[], wrong: Record<string, number>): QuizWord[] {
    const seen = new Set<string>();
    const list: QuizWord[] = [];
    words.forEach(w => { if (w.en && w.ar && !seen.has(w.en)) { seen.add(w.en); list.push(w); } });
    const score = (w: QuizWord) => wrong[w.en] ?? wrong[w.en.toLowerCase()] ?? 0;
    const hit = list.filter(w => score(w) > 0).sort((a, b) => score(b) - score(a));
    const rest = list.filter(w => score(w) === 0);
    return [...hit, ...rest];
}

// The review reading for a stretch: one short passage written from fifty of that stretch's own
// words, kept at the level it belongs to. Nothing is picked at runtime, so the question can quote
// exactly what the review carries.
function segKey(seg: Seg): string {
    return seg.level + ':' + (seg.label.indexOf('التاني') >= 0 ? '2' : '1');
}

function reviewPassage(seg: Seg, words: QuizWord[]): OxPassage | null {
    const rp = REV_PASSAGES[segKey(seg)];
    if (!rp) return null;
    const ar: Record<string, string> = {};
    words.forEach(w => { ar[w.en.toLowerCase()] = w.ar; });
    const toks = new Set(rp.text.toLowerCase().match(/[a-z']+/g) ?? []);
    const present = rp.words.map(w => w.toLowerCase()).filter(w => toks.has(w) && ar[w]);
    return { id: segKey(seg), title: rp.title, topic: '', text: rp.text, targets: present, ar };
}

// The sentence of the passage that carries the word, so the question asks what the word means where
// he has just read it, not in a list.
function sentenceWith(text: string, w: string): string {
    const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hit = new RegExp('\\b' + safe + '\\b', 'i');
    // A sentence ends at . ! or ? even when a closing quote or bracket comes after it, so a
    // question never opens on the tail of the sentence before it or on a stray quote mark.
    const parts = text.match(/[^.!?]+(?:[.!?]+["'”’)\]]*|$)/g) ?? [text];
    return parts.map(s => s.trim()).find(s => s && hit.test(s)) || '';
}

type CtxQ = { word: string; sentence: string; ar: string; options: string[] };

function contextQuiz(words: QuizWord[], passages: OxPassage[]): CtxQ[] {
    const out: CtxQ[] = [];
    const seen = new Set<string>();
    const allowed = new Set(passages.flatMap(p => p.targets));
    words.forEach(w => {
        if (seen.has(w.en) || !allowed.has(w.en.toLowerCase())) return;
        const sentence = passages.map(p => sentenceWith(p.text, w.en)).find(Boolean);
        if (!sentence) return;
        const opts = [w.ar];
        shuffle(words.filter(x => x.ar !== w.ar)).forEach(x => { if (opts.length < 4 && !opts.includes(x.ar)) opts.push(x.ar); });
        if (opts.length < 4) return;
        seen.add(w.en);
        out.push({ word: w.en, sentence, ar: w.ar, options: shuffle(opts) });
    });
    return out;
}

// How many words the review really carries for a stretch, so the question and the review agree.
function reviewCount(seg: Seg, words: QuizWord[]): number {
    const p = reviewPassage(seg, words);
    return p ? contextQuiz(words, [p]).length : 0;
}

// The review itself: the passage, then one question for each of its words, in importance order (his
// مش عارفها marks first), cut into batches so a longer run still has stopping points. It is a
// warm-up, not a test: it ends with a score and one way forward.
const REVIEW_BATCH = 25;

function SegmentReview({ seg, words, onDone, onAddWord }: { seg: Seg; words: QuizWord[]; onDone: () => void; onAddWord: (en: string, ar: string) => void }) {
    const passage = useMemo(() => reviewPassage(seg, words), [seg.level, seg.label]);
    const ctx = useMemo(() => (passage ? contextQuiz(words, [passage]) : []), [passage]);
    const [tap, setTap] = useState<string | null>(null);
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [wrong, setWrong] = useState(0);
    const [batchOk, setBatchOk] = useState(-1);
    const total = ctx.length;
    const q = ctx[step];
    const finished = total > 0 && step >= total;
    const atBatch = step > 0 && step < total && step % REVIEW_BATCH === 0 && batchOk !== step;
    const score = total - wrong;
    if (!passage) return null;
    return <div className="rts-exam">
        <div className="rts-exam-head">
            <span className="rts-exam-title">مراجعة {seg.label}</span>
            <span className="rts-exam-count">{total} كلمة</span>
        </div>
        <p className="rts-hint">اقرا القطعة الأول: كل كلمة عليها خلفية معناها موجود. بعدين جاوب على أسئلة كلماتها.</p>
        <OxCard p={passage} glossary={false} prefetch={false} tapped={tap} onTap={setTap} onAdd={onAddWord} />
        <p className="rts-sub">أسئلة على كلمات القطعة</p>
        {total === 0
            ? <p className="rts-hint">مفيش أسئلة كلمات على الجزء ده.</p>
            : atBatch
                ? <>
                    <p className="rts-exam-score">خلصت <b>{step}</b> من {total}</p>
                    <p className="rts-hint">فاضل {total - step} كلمة. تقدر تكمّل، أو تدخل {seg.level} دلوقتي وتكمّل المراجعة بعدين.</p>
                    <div className="rts-rev-actions">
                        <FileButton variant="primary" onClick={() => setBatchOk(step)}>كمّل</FileButton>
                        <FileButton variant="secondary" onClick={onDone}>ادخل {seg.level}</FileButton>
                    </div>
                </>
                : finished
                    ? <>
                        <p className="rts-exam-score">جبت <b>{score}</b> من {total}، ودي <b>{Math.round((score / total) * 100)}%</b></p>
                        <p className="rts-hint">دي مراجعة سريعة بس، مش اختبار. الكلمات دي هتقابلك في الأيام الجديدة.</p>
                        <div className="rts-rev-actions"><FileButton variant="primary" onClick={onDone}>يلا نبدأ</FileButton></div>
                    </>
                    : <>
                        <div className="rts-exam-q">
                            <span className="rts-exam-step">كلمة {step + 1} من {total}</span>
                            <p className="rts-exam-word" dir="ltr" style={{ fontSize: 16, fontWeight: 600 }}>{q.sentence}</p>
                            <p className="rts-hint" dir="ltr">What does “{q.word}” mean here?</p>
                            <div className="rts-exam-opts">
                                {q.options.map(opt => {
                                    const isPicked = choice === opt;
                                    const isRight = opt === q.ar;
                                    const cls = !choice ? 'rts-opt' : isRight ? 'rts-opt is-right' : isPicked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                                    return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => { if (choice) return; setChoice(opt); if (opt !== q.ar) setWrong(w => w + 1); }}>{opt}</button>;
                                })}
                            </div>
                        </div>
                        {choice && <div className="rts-rev-actions"><FileButton variant="primary" onClick={() => { setChoice(null); setStep(st => st + 1); }}>{step + 1 === total ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton></div>}
                    </>}
    </div>;
}

// The two-choice question and the review itself, kept in one place because they open from the level
// picker and again from inside a level.
function ReviewOfferCard({ seg, count, onReview, onSkip }: { seg: Seg; count: number; onReview: () => void; onSkip: () => void }) {
    return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="مراجعة سريعة قبل ما تبدأ؟" intro={`تحب تراجع ${count} كلمة من ${seg.label} في قطعة قصيرة وأسئلة عليها؟`} />
        <Group label="قبل ما تبدأ" heading={seg.label}>
            <p className="rts-hint">قطعة قصيرة من كلمات الجزء اللي فات، وأسئلة على كلماتها. الكلمات اللي علّمت إنك مش عارفها بتيجي الأول. تقدر تدخل المستوى في أي وقت.</p>
            <div className="rts-level-actions">
                <FileButton variant="primary" onClick={onReview}>أعمل المراجعة</FileButton>
                <FileButton variant="secondary" onClick={onSkip}>لا</FileButton>
            </div>
        </Group>
    </FileCard>;
}

function ReviewScreen({ seg, words, onDone, onAddWord }: { seg: Seg; words: QuizWord[]; onDone: () => void; onAddWord: (en: string, ar: string) => void }) {
    return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="مراجعة سريعة" intro={`قطعة من كلمات ${seg.label} وأسئلة عليها. خلصها وهتدخل المستوى على طول.`} />
        <Group label="قبل ما تبدأ" heading={seg.label}>
            <SegmentReview seg={seg} words={words} onAddWord={onAddWord} onDone={onDone} />
        </Group>
    </FileCard>;
}

function LevelTest({ onDone, onBack }: { onDone: (l: Level, mid: boolean) => void; onBack: () => void }) {
    // Options shuffled once per question, so the right one is not always on top.
    const [opts, setOpts] = useState<string[][]>(() => TEST_Q.map(x => shuffle(x.opts)));
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [answers, setAnswers] = useState<{ level: Level; ok: boolean }[]>([]);
    const q = TEST_Q[step];
    const qOpts = opts[step] ?? (q ? q.opts : []);
    const done = step >= TEST_Q.length;
    const pick = (opt: string) => {
        if (choice) return;
        setChoice(opt);
        setAnswers(a => [...a, { level: q.level, ok: opt === q.ar }]);
    };
    const next = () => { setChoice(null); setStep(v => v + 1); };
    if (done) {
        const per: Record<string, { ok: number; n: number }> = {};
        answers.forEach(a => { per[a.level] = per[a.level] || { ok: 0, n: 0 }; per[a.level].n++; if (a.ok) per[a.level].ok++; });
        const pct = (l: Level) => (per[l] ? per[l].ok / per[l].n : 0);
        const pickLevel: Level = pct('B2') >= 0.7 ? 'B2' : pct('B1') >= 0.6 ? 'B1' : 'A2';
        const mid = pct(pickLevel) >= 0.85;
        const info = LEVEL_INFO[pickLevel];
        const ready = info.ready;
        return <div className="rts-levels">
            <div className="rts-level-card">
                <div className="rts-level-top"><b className="rts-level-name">{pickLevel}</b><span className="rts-level-meta">{info.words} كلمة · {info.days} يوم</span></div>
                <p className="rts-level-desc">{info.desc}</p>
                <p className="rts-hint">جبت {Math.round(pct(pickLevel) * 100)}% في أسئلة {pickLevel}. {mid ? 'تقدر تبدأ من نص المستوى.' : 'الأفضل تبدأ من أول المستوى.'}</p>
                {ready
                    ? <div className="rts-level-actions">
                        <FileButton variant="primary" compact onClick={() => onDone(pickLevel, false)}>ابدأ من الأول</FileButton>
                        {info.built >= midDay(pickLevel) && <FileButton variant="secondary" compact onClick={() => onDone(pickLevel, true)}>ابدأ من النص</FileButton>}
                    </div>
                    : <>
                        <Callout title="الخطة دي لسه بتتجهز" tone="note">مستواك {pickLevel}، والخطة بتاعته لسه بتتكتب. مش هتلاقي مستوى تبدأ منه غير لما خطة كاملة تخلص، عشان متبدأش في نص طريق.</Callout>
                    </>}
            </div>
            <div className="rts-level-actions"><FileButton variant="secondary" compact onClick={onBack}>رجوع</FileButton></div>
        </div>;
    }
    return <div className="rts-exam">
        <div className="rts-exam-head">
            <span className="rts-exam-title">اختبار المستوى</span>
            <span className="rts-exam-count">سؤال {step + 1} من {TEST_Q.length}</span>
        </div>
        <p className="rts-hint">اختار معنى الكلمة. مش مهم تعرف كل حاجة، عشان نعرف نبدأ منين.</p>
        <div className="rts-exam-q">
            <bdi className="rts-exam-word" dir="ltr">{q.w}</bdi>
            <div className="rts-exam-opts">
                {qOpts.map(opt => {
                    const cls = !choice ? 'rts-opt' : opt === q.ar ? 'rts-opt is-right' : choice === opt ? 'rts-opt is-wrong' : 'rts-opt is-off';
                    return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => pick(opt)}>{opt}</button>;
                })}
            </div>
        </div>
        {choice && <div className="rts-rev-actions"><FileButton variant="primary" compact onClick={next}>{step + 1 === TEST_Q.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton></div>}
    </div>;
}

function BackButton({ onClick }: { onClick: () => void }) {
    return <button type="button" className="rts-back" onClick={onClick} aria-label="عودة">
        <span>عودة</span>
    </button>;
}

function LevelIntro({ onNext, audioOff, onAudioToggle }: { onNext: () => void; audioOff: boolean; onAudioToggle: () => void }) {
    return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <div className="rts-intro">
            <h1 className="rts-intro-title">كلمات أكسفورد</h1>
            <p className="rts-intro-lead">قايمة أكسفورد 3000 هي الكلمات الأساسية في الإنجليزي، وزوّدنا عليها باقي قسم B2 وقسم C1 من قايمة أكسفورد 5000، فالصفحة دي فيها <bdi dir="ltr">{PAGE_WORDS}</bdi> كلمة. أكسفورد عملتها بعد ما فحصت أكتر من مليارين كلمة من الكلام والكتابة الحقيقية، وطلعت منها الكلمات اللي بتتكرر أكتر وبتغطي الاستخدام اليومي.</p>
            <div className="rts-intro-block">
                <p className="rts-intro-kicker">{STAGE_COUNT[LEVEL_ORDER.length]}</p>
                <h2 className="rts-intro-head">الكلمات مقسومة على مستويات</h2>
                <div className="rts-bands">
                    {LEVEL_ORDER.map(l => <div className="rts-band" key={l}>
                        <span className="rts-band-name" dir="ltr">{l}</span>
                        <bdi className="rts-band-count" dir="ltr">{LEVEL_INFO[l].words}</bdi>
                        <span className="rts-band-unit">كلمة</span>
                    </div>)}
                </div>
                <p className="rts-intro-body">لو عرفت الكلمات دي كلها، تكون غطيت الكلمات الأساسية في الإنجليزي لحد مستوى <bdi dir="ltr">C1</bdi>.</p>
                <p className="rts-intro-body">الصفحة كلها فيها <bdi dir="ltr">{TRACK_WORDS}</bdi> كلمة، على <bdi dir="ltr">{PAGE_DAYS}</bdi> يوم.</p>
            </div>
            
            <div className="rts-intro-note">
                <p>الكلمات لوحدها مش بتخليك <bdi dir="ltr">C1</bdi>. المستوى بيتقاس بالكلام والسمع والقراءة كمان. الكلمات هي البنزين، مش المستوى نفسه.</p>
            </div>
            <div className="rts-intro-actions">
                <FileButton variant="primary" onClick={onNext}>التالي</FileButton>
            </div>
            <AudioToggle off={audioOff} onToggle={onAudioToggle} />
        </div>
    </FileCard>;
}

// A word from the band that is not part of the day progression. The word alone teaches
// nothing for "the" or "of", so each card carries an example sentence and plays it.
function ExtraCard({ x }: { x: { w: string; ar: string; ex: string } }) {
    const [state, setState] = useState<'idle' | 'loading' | 'playing'>('idle');
    const [msg, setMsg] = useState('');
    const player = useRef<Player | null>(null);
    const key = EXTRA_AUDIO[x.w];
    useEffect(() => { warm(key); return () => { player.current?.stop(); }; }, [key]);
    const speak = () => {
        if (state === 'playing' || state === 'loading') { player.current?.stop(); player.current = null; setState('idle'); return; }
        if (!key) return;
        setMsg('');
        setState('loading');
        player.current = play(key, () => setState('playing'), () => { setState('idle'); player.current = null; }, () => { setState('idle'); player.current = null; setMsg('مش قادر أجيب التسجيل ده دلوقتي. جرب تاني بعد شوية.'); });
    };
    return <div className="rts-extra">
        <div className="rts-extra-top">
            <bdi className="rts-en" dir="ltr">{x.w}</bdi>
            <span className="rts-extra-ar">{x.ar}</span>
            {key && <button type="button" className="rts-extra-say" aria-pressed={state !== 'idle'} onClick={speak}>{state === 'loading' ? 'بيجيب الصوت...' : state === 'playing' ? 'شغال... دوس توقف' : 'اسمع الجملة'}</button>}
        </div>
        <p className="rts-extra-ex" dir="ltr" lang="en">{x.ex}</p>
        {state === 'loading' && <p className="rts-loading-note" role="status">لحظة، بجهّز الصوت...</p>}
        {msg && <p className="rts-note" role="status">{msg}</p>}
    </div>;
}

// The step between the intro and the level picker: sign in with Google, or بعدين to carry on
// without an account. Progress is never blocked on this: signed out the page keeps working and
// keeps everything in the browser.
// The step between the intro and the level picker. There is no skip: the account is where the
// progress is kept. Two ways in, the Google button or an email and password form, and one line
// that says exactly what went wrong.
function SignInGate({ cloud, onDone }: { cloud: Cloud; onDone: () => void }) {
    const [mode, setMode] = useState<'choice' | 'email' | 'phone' | 'code'>('choice');
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [cc, setCc] = useState('+20');
    const [num, setNum] = useState('');
    const [code, setCode] = useState('');
    const [local, setLocal] = useState('');
    useEffect(() => { if (cloud.uid) onDone(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [cloud.uid]);
    const back = () => { setLocal(''); setMode('choice'); };
    const submitEmail = async (create: boolean) => {
        if (!email.trim() || !pass) { setLocal('اكتب الإيميل والباسورد الأول.'); return; }
        setLocal('');
        const err = await cloud.emailAuth(email, pass, create);
        if (!err) onDone();
    };
    const fullNumber = () => {
        const digits = (cc.replace(/[^\d]/g, '') ? '+' + cc.replace(/[^\d]/g, '') : '') + num.replace(/[^\d]/g, '').replace(/^0+/, '');
        return digits;
    };
    const sendCode = async () => {
        if (!num.trim()) { setLocal('اكتب رقم الموبايل الأول.'); return; }
        setLocal('');
        const err = await cloud.phoneSend(fullNumber());
        if (!err) { setCode(''); setMode('code'); }
    };
    const verifyCode = async () => {
        if (!code.trim()) { setLocal('اكتب الكود اللي وصلك.'); return; }
        setLocal('');
        const err = await cloud.phoneVerify(code);
        if (!err) onDone();
    };
    const heading = mode === 'choice' ? 'اختار طريقة الدخول' : mode === 'email' ? 'الدخول بالإيميل' : mode === 'phone' ? 'الدخول برقم الموبايل' : 'اكتب الكود';
    return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="تقدّمك في حسابك" intro="كل كلمة تخلصها بتتحفظ في حسابك، وتلاقي تقدمك زي ما هو لو فتحت الصفحة من أي جهاز تاني." />
        <Group label="حسابك" heading={heading}>
            {mode === 'choice' && <>
                <button type="button" className="rts-google" onClick={cloud.signIn} disabled={cloud.busy}>
                    <svg className="rts-google-g" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <span className="rts-google-label">{cloud.busy ? 'بفتح جوجل...' : 'سجّل بجوجل'}</span>
                </button>
                <button type="button" className="rts-email-btn" onClick={() => { setLocal(''); setMode('email'); }}><span>Email</span></button>
                <div className="rts-skip-row"><FileButton variant="secondary" compact onClick={() => { cloud.skip(); onDone(); }}>بعدين</FileButton></div>
            </>}
            {mode === 'email' && <>
                <div className="rts-auth-form">
                    <label className="rts-label">الإيميل
                        <input className="rts-input" type="email" inputMode="email" autoComplete="email" dir="ltr" value={email} onChange={e => setEmail(e.target.value)} />
                    </label>
                    <label className="rts-label">الباسورد
                        <input className="rts-input" type="password" autoComplete="current-password" dir="ltr" value={pass} onChange={e => setPass(e.target.value)} />
                    </label>
                </div>
                <div className="rts-auth-actions">
                    <FileButton variant="primary" onClick={() => submitEmail(false)}>{cloud.busy ? 'بيدخل...' : 'دخول'}</FileButton>
                    <FileButton variant="secondary" onClick={() => submitEmail(true)}>{cloud.busy ? 'بيجهّز الحساب...' : 'اعمل حساب جديد'}</FileButton>
                </div>
                <button type="button" className="rts-auth-back" onClick={back}>رجوع</button>
            </>}
            {mode === 'phone' && <>
                <div className="rts-auth-form">
                    <label className="rts-label">كود الدولة
                        <input className="rts-input" type="tel" inputMode="tel" dir="ltr" value={cc} onChange={e => setCc(e.target.value)} />
                    </label>
                    <label className="rts-label">رقم الموبايل
                        <input className="rts-input" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={num} onChange={e => setNum(e.target.value)} />
                    </label>
                </div>
                <div className="rts-auth-actions">
                    <FileButton variant="primary" onClick={sendCode}>{cloud.busy ? 'بيبعت الكود...' : 'ابعت الكود'}</FileButton>
                </div>
                <div id="rts-recaptcha" />
                <button type="button" className="rts-auth-back" onClick={back}>رجوع</button>
            </>}
            {mode === 'code' && <>
                <div className="rts-auth-form">
                    <label className="rts-label">الكود اللي وصلك في رسالة
                        <input className="rts-input" type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr" value={code} onChange={e => setCode(e.target.value)} />
                    </label>
                </div>
                <div className="rts-auth-actions">
                    <FileButton variant="primary" onClick={verifyCode}>{cloud.busy ? 'بيتأكد...' : 'تأكيد'}</FileButton>
                    <FileButton variant="secondary" onClick={() => { setCode(''); setLocal(''); setMode('phone'); }}>ابعت كود تاني</FileButton>
                </div>
                <div id="rts-recaptcha" />
                <button type="button" className="rts-auth-back" onClick={back}>رجوع</button>
            </>}
            {(local || cloud.error) && <p className="rts-note" role="status">{local || cloud.error}</p>}
        </Group>
    </FileCard>;
}

// Shown for the moment it takes to restore a session, so a returning reader never sees the
// sign-in screen flash before their own progress opens.
function CheckingCard() {
    return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Group label="حسابك" heading="بنجهّز حسابك">
            <p className="rts-hint" role="status">لحظة واحدة وبنفتح تقدمك...</p>
        </Group>
    </FileCard>;
}

// ---- the grammar track ------------------------------------------------------
// Its own section, opened from the level picker: explanation in Arabic, examples in English, then
// practice with the same right/wrong shape as the meaning quiz. It keeps no record and touches
// nothing of the word flow, so his progress there is exactly as it was.
function GrammarQuiz({ qs }: { qs: GrammarQ[] }) {
    // The options are shuffled once per question, so the right one is not always first. The answer
    // is still matched by its text, so the feedback and the score stay correct.
    const [order, setOrder] = useState<GrammarQ[]>(() => qs.map(q => ({ ...q, opts: shuffle(q.opts) })));
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [wrong, setWrong] = useState(0);
    const finished = step >= order.length;
    const q = order[step];
    const restart = () => { setOrder(qs.map(q => ({ ...q, opts: shuffle(q.opts) }))); setStep(0); setChoice(null); setWrong(0); };
    const pick = (opt: string) => {
        if (choice) return;
        setChoice(opt);
        if (opt !== q.right) setWrong(w => w + 1);
    };
    return <div className="rts-exam">
        <div className="rts-exam-head">
            <span className="rts-exam-title">تمرين على الموضوع</span>
            <span className="rts-exam-count">{qs.length} أسئلة</span>
        </div>
        {finished
            ? <>
                <p className="rts-exam-score">جبت <b>{qs.length - wrong}</b> من {qs.length}، ودي <b>{Math.round(((qs.length - wrong) / qs.length) * 100)}%</b></p>
                <p className="rts-hint">{wrong === 0 ? 'كله صح. جرب تاني بعد شوية عشان تتأكد إنها مش حفظ لحظي.' : 'ارجع للشرح فوق واقرا الجزء اللي غلطت فيه، وبعدين جرب تاني.'}</p>
                <div className="rts-rev-actions"><FileButton variant="secondary" compact onClick={restart}>التمرين تاني</FileButton></div>
            </>
            : <>
                <div className="rts-exam-q">
                    <span className="rts-exam-step">سؤال {step + 1} من {qs.length}</span>
                    <p className="rts-gr-ask">{q.ask}</p>
                    {q.en && <p className="rts-gr-sent" dir="ltr">{q.en}</p>}
                    <div className="rts-exam-opts">
                        {q.opts.map(opt => {
                            const picked = choice === opt;
                            const isRight = opt === q.right;
                            const cls = !choice ? 'rts-opt' : isRight ? 'rts-opt is-right' : picked ? 'rts-opt is-wrong' : 'rts-opt is-off';
                            return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => pick(opt)} dir={/[\u0600-\u06FF]/.test(opt) ? 'rtl' : 'ltr'}>{opt}</button>;
                        })}
                    </div>
                </div>
                {choice && <>
                    <p className={`rts-msg${choice === q.right ? ' is-ok' : ''}`} role="status">{choice === q.right ? 'صح. ' : `لأ، الصح: ${q.right}. `}{q.why}</p>
                    <div className="rts-rev-actions">
                        <FileButton variant="primary" compact onClick={() => { setChoice(null); setStep(x => x + 1); }}>{step + 1 === qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton>
                    </div>
                </>}
            </>}
    </div>;
}

function GrammarVideoBox({ v }: { v: GrammarVideo }) {
    return <div className="rts-gr-video">
        <div className="rts-gr-frame">
            <iframe
                src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1`}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
        </div>
        <p className="rts-gr-video-cap">فيديو الشرح: <bdi dir="ltr">{v.title}</bdi> — {v.channel}</p>
        <p className="rts-hint">لو الفيديو مش ظاهر هنا، <a className="rts-gr-video-alt" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">افتحه على يوتيوب</a>.</p>
        <p className="rts-hint">{v.why}</p>
    </div>;
}

// One rule, as it appears both inside the level (between the days) and from the جرامر button:
// the written explanation, the video that goes with it, then the practice.
function GrammarRuleBlock({ rule, onExam }: { rule: GrammarRule; onExam: () => void }) {
    return <div className="rts-gr-rule">
        <div className="rts-exam-head">
            <span className="rts-exam-title">{rule.title}</span>
            <span className="rts-exam-count">{rule.level}</span>
        </div>
        {rule.intro && <p className="rts-hint">{rule.intro}</p>}
        {rule.video && <GrammarVideoBox v={rule.video} />}
        {rule.sections?.map(sec => <div key={sec.head} className="rts-gr-sec">
            <p className="rts-gr-head">{sec.head}</p>
            <p className="rts-hint">{sec.body}</p>
            {sec.examples && <div className="rts-gr-ex">
                {sec.examples.map(ex => <div key={ex.en} className="rts-gr-exrow">
                    <bdi className="rts-en" dir="ltr">{ex.en}</bdi>
                    <span className="rts-ox-ar">{ex.ar}</span>
                </div>)}
            </div>}
        </div>)}
        {rule.quiz && <div className="rts-rev-actions">
            <FileButton variant="primary" compact onClick={onExam}>خش الامتحان</FileButton>
        </div>}
    </div>;
}

// The exam for one rule on its own screen: same marking as everywhere else, a reason after every
// answer, and a score with a restart at the end.
function GrammarExamBody({ rule, onBack }: { rule: GrammarRule; onBack: () => void }) {
    return <div className="rts-gr-rule">
        <div className="rts-backrow"><BackButton onClick={onBack} /></div>
        <div className="rts-exam-head">
            <span className="rts-exam-title">امتحان: {rule.title}</span>
            <span className="rts-exam-count">{rule.level}</span>
        </div>
        <p className="rts-hint">أسئلة على القاعدة لوحدها. كل إجابة بتظهر صح ولا غلط مع سببها، وفي الآخر درجتك.</p>
        {rule.quiz && <GrammarQuiz qs={rule.quiz} />}
    </div>;
}

// "أخرى": eight reviews on every level card, four over each text's words and four over each text's
// grammar. Each one shows exactly the material its name says, then an exam whose questions come in
// a fresh order every time. Nothing here reads or writes the saved progress.
type OtherPick = { part: 1 | 2; what: 'words' | 'grammar'; quick: boolean };
type OtherQ = { head: string; ask: string; opts: string[]; right: string; why?: string };

function otherWords(level: Level, part: 1 | 2): QuizWord[] {
    const s = midDay(level);
    const out: QuizWord[] = [];
    const seen = new Set<string>();
    TRACKS[level].filter(d => (part === 1 ? d.n < s : d.n >= s)).forEach(d => d.passages.forEach(p => p.targets.forEach(t => {
        const k = t.toLowerCase();
        if (seen.has(k)) return;
        seen.add(k);
        out.push({ en: t, ar: meaningOf(p, t) });
    })));
    return out;
}

function otherRules(level: Level, part: 1 | 2): GrammarRule[] {
    const s = midDay(level);
    return rulesOf(level).filter(r => (part === 1 ? r.afterDay < s : r.afterDay >= s));
}

function buildOtherExam(level: Level, pick: OtherPick): OtherQ[] {
    if (pick.what === 'words') {
        const pool = otherWords(level, pick.part);
        const n = Math.min(pick.quick ? 10 : 25, pool.length);
        return shuffle(pool).slice(0, n).map(w => {
            const others = shuffle(pool.filter(x => x.ar && x.ar !== w.ar)).slice(0, 3).map(x => x.ar);
            return { head: w.en, ask: 'اختار معنى الكلمة.', opts: shuffle([w.ar, ...others].filter(Boolean)), right: w.ar };
        });
    }
    const all = otherRules(level, pick.part).flatMap(r => (r.quiz ?? []).map(x => ({ ...x, rule: r.title })));
    const n = Math.min(pick.quick ? 8 : all.length, all.length);
    return shuffle(all).slice(0, n).map(x => ({ head: x.rule, ask: x.ask, opts: shuffle(x.opts), right: x.right, why: x.why }));
}

const OTHER_LABELS = (part: 1 | 2, what: 'words' | 'grammar', quick: boolean) =>
    `مراجعه ${quick ? 'سريعه' : 'شامله'} على ${what === 'words' ? 'كلمات' : 'جرامر'} النص ${part === 1 ? 'الأول' : 'التاني'}`;

function OtherScreen({ level, onBack }: { level: Level; onBack: () => void }) {
    const [pick, setPick] = useState<OtherPick | null>(null);
    const [stage, setStage] = useState<'review' | 'exam'>('review');
    const [qs, setQs] = useState<OtherQ[]>([]);
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [right, setRight] = useState(0);
    const start = (p: OtherPick) => { setPick(p); setStage('review'); setQs(buildOtherExam(level, p)); setStep(0); setChoice(null); setRight(0); };
    const back = () => { setPick(null); setStage('review'); setStep(0); setChoice(null); };
    if (!pick) return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={onBack} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title={`مراجعة على مستوى ${lvlName(level)}`} intro="اختار اللي عايز تراجعه. كل مراجعة على نص واحد بس: كلماته أو جرامره، مش خليط بين النصين. كل واحدة بتبدأ بمراجعة قصيرة على المادة نفسها، وبعدها امتحان." />
        <Group label="المستوى" heading="اختار نوع المراجعة">
            {([1, 2] as const).map(part => <div key={part} className="rts-level-actions">
                <FileButton variant="primary" compact onClick={() => start({ part, what: 'words', quick: true })}>{OTHER_LABELS(part, 'words', true)}</FileButton>
                <FileButton variant="secondary" compact onClick={() => start({ part, what: 'words', quick: false })}>{OTHER_LABELS(part, 'words', false)}</FileButton>
            </div>)}
            {([1, 2] as const).map(part => <div key={'g' + part} className="rts-level-actions">
                <FileButton variant="primary" compact onClick={() => start({ part, what: 'grammar', quick: true })}>{OTHER_LABELS(part, 'grammar', true)}</FileButton>
                <FileButton variant="secondary" compact onClick={() => start({ part, what: 'grammar', quick: false })}>{OTHER_LABELS(part, 'grammar', false)}</FileButton>
            </div>)}
        </Group>
    </FileCard>;
    const title = OTHER_LABELS(pick.part, pick.what, pick.quick);
    const words = pick.what === 'words' ? otherWords(level, pick.part) : [];
    const rules = pick.what === 'grammar' ? otherRules(level, pick.part) : [];
    const shown = pick.what === 'words' ? (pick.quick ? words.slice(0, 20) : words) : rules;
    if (stage === 'review') return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={back} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title={title} intro={pick.what === 'words'
            ? `كلمات النص ${pick.part === 1 ? 'الأول' : 'التاني'} من ${lvlName(level)}، من غير أي كلمة من النص ${pick.part === 1 ? 'التاني' : 'الأول'}. اقراها مرة، وبعدين امتحان عليها.`
            : `قواعد النص ${pick.part === 1 ? 'الأول' : 'التاني'} من ${lvlName(level)} بس، من غير قواعد النص ${pick.part === 1 ? 'التاني' : 'الأول'}. اقراها مرة، وبعدين امتحان عليها.`} />
        <Group label="المراجعة" heading={pick.what === 'words' ? `${shown.length} كلمة` : `${rules.length} قاعدة`}>
            {pick.what === 'words'
                ? <ul className="rts-other-list">{shown.map(w => <li key={w.en}><bdi className="rts-en" dir="ltr">{w.en}</bdi><span className="rts-ox-ar">{w.ar}</span></li>)}</ul>
                : <div className="rts-gr-list">{rules.map(r => <div key={r.id}>
                    <p className="rts-gr-head">{r.title}</p>
                    {r.intro && <p className="rts-hint">{r.intro}</p>}
                    {!pick.quick && (r.sections ?? []).map((s, i) => <div key={i}>
                        <p className="rts-gr-sec-head">{s.head}</p>
                        <p className="rts-gr-sec-body">{s.body}</p>
                        {(s.examples ?? []).map((x, j) => <p key={j} className="rts-gr-ex"><bdi dir="ltr">{x.en}</bdi> <span>{x.ar}</span></p>)}
                    </div>)}
                </div>)}</div>}
            <div className="rts-rev-actions"><FileButton variant="primary" compact onClick={() => setStage('exam')}>يلا نمتحن</FileButton></div>
        </Group>
    </FileCard>;
    if (qs.length === 0) return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={back} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title={title} intro="مفيش أسئلة جاهزة على الجزء ده لسه." />
        <Group label="الامتحان" heading="مفيش أسئلة"><p className="rts-hint">الجزء ده لسه من غير أسئلة. جرّب نوع تاني من المراجعة.</p></Group>
    </FileCard>;
    const q = qs[step];
    const done = step >= qs.length;
    if (done) {
        const pct = Math.round((right / qs.length) * 100);
        return <FileCard lang="ar" dir="rtl">
            <div className="rts-backrow"><BackButton onClick={back} /></div>
            <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
            <Header title={title} intro="النتيجة، ومفيش حاجة منها اتحفظت في تقدمك." />
            <Group label="النتيجة" heading={`${pct}%`}>
                <p className="rts-hint">جبت {right} من {qs.length}. المراجعة دي مش بتتحسب في تقدم المستوى.</p>
                <div className="rts-rev-actions">
                    <FileButton variant="primary" compact onClick={() => start(pick)}>جرّب تاني</FileButton>
                    <FileButton variant="secondary" compact onClick={back}>مراجعة تانية</FileButton>
                </div>
            </Group>
        </FileCard>;
    }
    return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={back} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <div className="rts-exam">
            <div className="rts-exam-head">
                <span className="rts-exam-title">{title}</span>
                <span className="rts-exam-count">سؤال {step + 1} من {qs.length}</span>
            </div>
            <p className="rts-hint">{q.head}</p>
            <div className="rts-exam-q">
                <bdi className="rts-exam-word" dir="ltr">{q.ask}</bdi>
                <div className="rts-exam-opts">
                    {q.opts.map(opt => {
                        const cls = !choice ? 'rts-opt' : opt === q.right ? 'rts-opt is-right' : choice === opt ? 'rts-opt is-wrong' : 'rts-opt is-off';
                        return <button key={opt} type="button" className={cls} disabled={!!choice} onClick={() => {
                            if (choice) return;
                            setChoice(opt);
                            if (opt === q.right) setRight(v => v + 1);
                        }}>{opt}</button>;
                    })}
                </div>
            </div>
            {choice && q.why && <p className="rts-hint">{q.why}</p>}
            {choice && <div className="rts-rev-actions"><FileButton variant="primary" compact onClick={() => { setChoice(null); setStep(v => v + 1); }}>{step + 1 === qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</FileButton></div>}
        </div>
    </FileCard>;
}

// The screen behind a level's جرامر button: every rule of that level, each one a button with its
// name. The rules are the same ones that sit between the days, so nothing is listed twice.
function GrammarListCard({ level, onBack }: { level: Level; onBack: () => void }) {
    const [openId, setOpenId] = useState<string | null>(null);
    const [exam, setExam] = useState(false);
    const rules = rulesOf(level);
    const open = openId ? ruleById(openId) : null;
    if (open && exam) return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Group label={level} heading="امتحان القاعدة">
            <GrammarExamBody rule={open} onBack={() => setExam(false)} />
        </Group>
    </FileCard>;
    if (open) return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={() => setOpenId(null)} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title={open.title} intro={open.intro} />
        <Group label={level} heading="الشرح والفيديو">
            <GrammarRuleBlock rule={open} onExam={() => setExam(true)} />
        </Group>
    </FileCard>;
    return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={onBack} /></div>
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title={'جرامر ' + lvlName(level)} intro="كل قواعد المستوى ده في مكان واحد، بنفس ترتيب الأيام. القاعدة بتظهر كمان بين الأيام في مكانها جوه المستوى." />
        <Group label="القواعد" heading="اختار القاعدة">
            <div className="rts-gr-topics">
                {rules.map(r => <div key={r.id} className={`rts-gr-topic${r.ready ? ' is-ready' : ''}`}>
                    <span className="rts-gr-name">{r.title}</span>
                    <span className="rts-gr-after">بعد يوم {r.afterDay}</span>
                    {r.ready
                        ? <FileButton variant="primary" compact onClick={() => setOpenId(r.id)}>افتح</FileButton>
                        : <span className="rts-gr-soon">قريب</span>}
                </div>)}
            </div>
        </Group>
    </FileCard>;
}

function LevelPicker({ onPick, audioOff, onAudioToggle, startAtIntro = true, lastDay, cloud, wrong, onAddWord }: { onPick: (l: Level, startDay?: number) => void; audioOff: boolean; onAudioToggle: () => void; startAtIntro?: boolean; lastDay?: Record<Level, number>; cloud: Cloud; wrong: Record<string, number>; onAddWord: (en: string, ar: string) => void }) {
    const [testing, setTesting] = useState(false);
    const [intro, setIntro] = useState(startAtIntro);
    const [gate, setGate] = useState(false);
    const [grammarLevel, setGrammarLevel] = useState<Level | null>(null);
    const [otherLevel, setOtherLevel] = useState<Level | null>(null);
    const [offer, setOffer] = useState<{ l: Level; startDay?: number; seg: Seg; words: QuizWord[]; count: number } | null>(null);
    const [reviewing, setReviewing] = useState(false);
    // A fresh start asks first whether he wants the warm-up; anything else goes straight in.
    const pick = (l: Level, startDay?: number) => {
        const seg = prevSegment(l, startDay);
        if (seg) {
            const words = rankWords(segWords(seg), wrong || {});
            // The number in the question is what the review really carries: the words of the
            // stretch that the passages actually use, so the promise matches what he gets.
            const count = reviewCount(seg, words);
            if (count >= 4) { setOffer({ l, startDay, seg, words, count }); setReviewing(false); return; }
        }
        onPick(l, startDay);
    };
    if (intro) return <LevelIntro onNext={() => { setIntro(false); if (CAN_SIGN_IN && !cloud.uid && !cloud.skipped) setGate(true); }} audioOff={audioOff} onAudioToggle={onAudioToggle} />;
    if (gate && CAN_SIGN_IN) return <SignInGate cloud={cloud} onDone={() => setGate(false)} />;
    if (grammarLevel) return <GrammarListCard level={grammarLevel} onBack={() => setGrammarLevel(null)} />;
    if (otherLevel) return <OtherScreen level={otherLevel} onBack={() => setOtherLevel(null)} />;
    if (offer && reviewing) return <ReviewScreen seg={offer.seg} words={offer.words} onAddWord={onAddWord}
        onDone={() => { const o = offer; setOffer(null); setReviewing(false); onPick(o.l, o.startDay); }} />;
    if (offer) return <ReviewOfferCard seg={offer.seg} count={offer.count}
        onReview={() => setReviewing(true)}
        onSkip={() => { const o = offer; setOffer(null); onPick(o.l, o.startDay); }} />;
    if (testing) return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="اختبار المستوى" intro={`${TEST_Q.length} سؤال معنى، من كل المستويات، حوالي 3 دقايق. النتيجة تقترح مستوى وتقدر تغيّرها.`} />
        <Group label="الاختبار" heading="اختار معنى الكلمة">
            <LevelTest onBack={() => setTesting(false)} onDone={(l, mid) => pick(l, mid ? midDay(l) : 1)} />
        </Group>
    </FileCard>;
    return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={() => setIntro(true)} /></div>
        <div className="rts-backspace" aria-hidden="true" />
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="مذاكرتي: كلمات أكسفورد على مستواك" intro="كل مستوى لوحده: كلماته من قائمته بس، وأيامه وخطته. اختار مستواك أو اختبر نفسك الأول." />
        <Group label="أول خطوة" heading="اختار مستواك">
            <p className="rts-hint">كل مستوى له أيامه وكلماته لوحده، وتقدمك محفوظ لكل مستوى على حدة. لو مش متأكد، الاختبار بيديك اقتراح في 3 دقايق.</p>
            <div className="rts-level-actions"><FileButton variant="primary" compact onClick={() => setTesting(true)}>اختبر مستواك (3 دقايق)</FileButton></div>
            <div className="rts-levels">
                {LEVEL_ORDER.map(l => {
                    const info = LEVEL_INFO[l];
                    const open = info.ready;
                    return <div className="rts-level-card" key={l}>
                        <div className="rts-level-top"><b className="rts-level-name">{lvlName(l)}</b><span className="rts-level-meta">{info.words} كلمة · {info.days} يوم</span></div>
                        <p className="rts-level-desc">{info.desc}</p>
                        {open
                            ? <div className="rts-level-halves">
                                <div className="rts-level-actions">
                                    <FileButton variant="primary" compact onClick={() => { if ((lastDay?.[l] ?? 1) > 1) onPick(l); else pick(l); }}>{(lastDay?.[l] ?? 1) > 1 ? `كمّل من يوم ${lastDay?.[l]}` : 'من الأول'}</FileButton>
                                    <FileButton variant="secondary" compact onClick={() => setGrammarLevel(l)}>جرامر النص الأول</FileButton>
                                </div>
                                {info.built >= midDay(l) && <div className="rts-level-actions">
                                    <FileButton variant="secondary" compact onClick={() => pick(l, midDay(l))}>من النص (يوم {midDay(l)})</FileButton>
                                    <FileButton variant="secondary" compact onClick={() => setGrammarLevel(l)}>جرامر النص التاني</FileButton>
                                </div>}
                                <div className="rts-level-actions">
                                    <FileButton variant="secondary" compact onClick={() => setOtherLevel(l)}>أخرى</FileButton>
                                </div>
                            </div>
                            : <p className="rts-level-soon">قريب</p>}
                    </div>;
                })}
            </div>
        </Group>
        <Group label="حسابك" heading="تزامن التقدم">
            {!CAN_SIGN_IN
                ? <p className="rts-hint">تسجيل الدخول بيتفعّل على لينك الصفحة الأساسي، وهناك تقدمك بيتحفظ في حسابك كمان. من هنا كل حاجة شغالة وتقدمك محفوظ على الجهاز ده.</p>
                : cloud.uid
                    ? <p className="rts-hint">مسجل دخول: <bdi dir="ltr">{cloud.email}</bdi>. تقدمك بيتزامن مع حسابك.</p>
                    : <p className="rts-hint">من غير حساب، تقدمك محفوظ على الجهاز ده بس. لو سجلت دخول، بيتحفظ في حسابك كمان.</p>}
            {CAN_SIGN_IN && cloud.error && <p className="rts-note" role="status">{cloud.error}</p>}
            {CAN_SIGN_IN && cloud.uid && <div className="rts-level-actions">
                <FileButton variant="secondary" compact onClick={cloud.signOut}>تسجيل الخروج</FileButton>
            </div>}
        </Group>
    </FileCard>;
}

function AppInner({ store }: { store: Store }) {
    const { data, setData, setLevel, saved } = store;
    const level = data.level ?? null;
    const days = level ? (TRACKS[level] ?? []) : [];
    // The rule's own exam opens over the rule, and closes back onto it.
    const [grExam, setGrExam] = useState(false);
    const [audioPref, setAudioPref] = useLocalState<{ off?: boolean }>('rts.v2.audio', {});
    const audioOff = !!audioPref.off;
    // Read during render so the clips that mount with this screen already know the choice.
    setWarmEnabled(!audioOff);
    const toggleAudio = () => setAudioPref({ off: !audioOff });
    const NAV = useMemo(() => buildNav(days, level as Level), [days, level]);
    const [sel, setSel] = useState('d1');
    const [leftLevel, setLeftLevel] = useState(false);
    const [revMsg, setRevMsg] = useState('');
    const [oxTap, setOxTap] = useState<{ pid: string; word: string } | null>(null);
    const [en, setEn] = useState('');
    const [ar, setAr] = useState('');
    const [armed, setArmed] = useState<number | null>(null);
    const [msg, setMsg] = useState('');
    const [tapped, setTapped] = useState<string | null>(null);
    const [speakMsg, setSpeakMsg] = useState('');
    const [mine, setMine] = useState('');
    const [dayHelp, setDayHelp] = useState(false);
    const [carryOpen, setCarryOpen] = useState(false);
    const [carryPick, setCarryPick] = useState<Level | null>(null);
    const [carryMsg, setCarryMsg] = useState('');
    const [online, setOnline] = useState<Record<string, { state: 'loading' | 'ok' | 'error'; text: string }>>({});

    useEffect(() => {
        if (!saved.ready) return;
        const dayNo = typeof data.oxDay === 'number' && data.oxDay >= 1 && data.oxDay <= days.length ? data.oxDay : 1;
        setSel(typeof data.sel === 'string' && data.sel ? data.sel : 'd' + dayNo);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [saved.ready, level]);

    // كلماتي fills as he moves on: the day he leaves gets its 30 words added once.
    // A day with nothing after it in the plan is added when he marks it done.
    const prevSel = useRef<string | null>(null);
    useEffect(() => {
        if (!saved.ready) return;
        const prev = prevSel.current;
        prevSel.current = sel;
        if (!prev || prev === sel) return;
        const nav = NAV.find(x => x.key === prev);
        if (!nav || nav.type !== 'day') return;
        addDayWords(nav.from);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [saved.ready, sel]);

    // Pass the updater through instead of applying it to this render's snapshot, so two edits
    // in one handler (mark a gate, then move the day) cannot overwrite each other.
    const edit = (fn: (d: Data) => Data) => { if (saved.ready) setData(fn); };
    const knownSet = new Set(((data.known || []) as string[]).map(w => w.toLowerCase()));
    // The material before his starting point, and which of it a level has counted.
    const material = level ? earlierParts(level, data.oxDay) : [];
    const carriedDays: Partial<Record<Level, Set<number>>> = {};
    const carriedBy: Partial<Record<Level, 'test' | 'choice'>> = {};
    LEVEL_ORDER.forEach(l => {
        const c = store.all[l]?.carry;
        if (!c) return;
        earlierParts(l, store.all[l]?.oxDay ?? 1).forEach(m => {
            const set = carriedDays[m.level] ?? new Set<number>();
            m.days.forEach(n => set.add(n));
            carriedDays[m.level] = set;
            if (!carriedBy[m.level]) carriedBy[m.level] = c.how;
        });
    });
    // Carried words count as known everywhere, without writing thousands of entries into the
    // saved list.
    material.forEach(m => { if (carriedBy[m.level]) partsPool([m]).forEach(w => knownSet.add(w.en.toLowerCase())); });
    const markKnown = (w: string) => edit(d => ({ ...d, known: Array.from(new Set([...(d.known || []), w.toLowerCase()])) }));
    // "عارفها" keeps the word where it is and files the sentence written for it into his own
    // words, which is the sub-words counter. A word he already has just becomes his own and
    // keeps the sentence; nothing about the passage, its audio or the quizzes changes.
    const saveSub = (w: string, ar: string, s: string) => {
        markKnown(w);
        edit(d => {
            const key = w.toLowerCase();
            const at = d.words.findIndex(x => x.en.toLowerCase() === key);
            if (at >= 0) return { ...d, words: d.words.map((x, i) => i === at ? { ...x, own: true, ar: x.ar || ar, s: s || x.s } : x) };
            if (d.words.length >= MAX_WORDS) return d;
            return { ...d, words: [{ id: d.next, en: w, ar, uses: 0, own: true, s }, ...d.words], next: d.next + 1 };
        });
    };
    const addDayWords = (dayNo: number) => setData(prev => {
        const done = prev.autoDays || [];
        if (done.includes(dayNo)) return prev;
        const d0 = days.find(x => x.n === dayNo);
        if (!d0) return prev;
        const have = new Set(prev.words.map(w => w.en.toLowerCase()));
        let id = prev.next;
        const fresh: Word[] = [];
        for (const p of d0.passages) for (const w of p.targets) {
            const key = w.toLowerCase();
            if (have.has(key)) continue;
            have.add(key);
            fresh.push({ id: id++, en: w, ar: meaningOf(p, w), uses: 0 });
        }
        return { ...prev, words: [...prev.words, ...fresh], next: id, autoDays: [...done, dayNo] };
    });

    const lookup = async (word: string) => {
        setTapped(word);
        if (online[word]?.state === 'ok' || online[word]?.state === 'loading') return;
        setOnline(o => ({ ...o, [word]: { state: 'loading', text: '' } }));
        try {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), 8000);
            const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&dt=bd&q=${encodeURIComponent(word)}`, { signal: ctl.signal });
            clearTimeout(timer);
            if (!r.ok) throw new Error('status');
            const j = await r.json();
            const main: string = j?.[0]?.[0]?.[0] ?? '';
            const extra: string[] = Array.isArray(j?.[1]) ? j[1].slice(0, 2).map((e: any) => (e?.[1] ?? []).slice(0, 3).join('، ')).filter(Boolean) : [];
            const all = [main, ...extra].filter(Boolean).join(' / ');
            if (!all) throw new Error('empty');
            setOnline(o => ({ ...o, [word]: { state: 'ok', text: all } }));
        } catch {
            setOnline(o => ({ ...o, [word]: { state: 'error', text: '' } }));
        }
    };
    const pastedMeaning = (w: string): { text: string | null; note: string } => {
        const o = online[w];
        if (!o || o.state === 'loading') return { text: null, note: 'بدوّر على المعنى...' };
        if (o.state === 'ok') return { text: o.text, note: 'ترجمة آلية من النت، ممكن تغلط. اتأكد منها لو الكلمة مهمة.' };
        return { text: null, note: 'مقدرتش أجيب الترجمة. اتأكد إن النت شغال وجرب تاني.' };
    };

    const today = cairoToday();
    const off = today.wd === 6;
    const doneToday = data.days[today.key] ?? [];
    const totalMin = STEPS.reduce((s, x) => s + x.min, 0);
    const mastered = data.words.filter(w => w.uses >= TARGET).length;
    const daysDone = Object.values(data.days).filter(d => d.length === STEPS.length).length;

    const addWord = (preEn?: string, preAr?: string) => {
        const w = (preEn ?? en).trim();
        const meaning = (preAr ?? ar).trim();
        if (!w) { setMsg('اكتب الكلمة الأول.'); return; }
        if (data.words.length >= MAX_WORDS) { setMsg(`وصلت ${MAX_WORDS} كلمة. امسح كلمات خلصت عشان تضيف.`); return; }
        if (data.words.some(x => x.en.toLowerCase() === w.toLowerCase())) { setMsg('الكلمة دي مكتوبة قبل كده.'); return; }
        edit(d => ({ ...d, words: [{ id: d.next, en: w.slice(0, 40), ar: meaning.slice(0, 60), uses: 0, own: true }, ...d.words], next: d.next + 1 }));
        setEn(''); setAr(''); setMsg('');
    };
    const speak = () => {
        setSpeakMsg('');
        const r = phoneSpeak(mine, 0.8);
        if (!r.ok) setSpeakMsg('النص اللي بتلزقه مش معايا تسجيله، فبيتقرا بصوت التليفون، وصوت التليفون ده مش فيه إنجليزي. كلمات الأيام ليها تسجيل جاهز وتشتغل عادي.');
    };
    const bump = (id: number, by: number) => edit(d => ({ ...d, words: d.words.map(w => w.id === id ? { ...w, uses: Math.max(0, Math.min(TARGET, w.uses + by)) } : w) }));
    const remove = (id: number) => {
        if (armed !== id) { setArmed(id); return; }
        edit(d => ({ ...d, words: d.words.filter(w => w.id !== id) }));
        setArmed(null);
    };
    const toggleStep = (id: number) => edit(d => {
        const cur = d.days[today.key] ?? [];
        const nxt = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
        const days = { ...d.days, [today.key]: nxt };
        const keys = Object.keys(days).sort();
        while (keys.length > 30) delete days[keys.shift()!];
        const doneDays = d.doneDays ?? [];
        const autoDone = nxt.length === STEPS.length && active.type === 'day' && !doneDays.includes(active.from)
            ? [...doneDays, active.from]
            : doneDays;
        return { ...d, days, doneDays: autoDone };
    });
    const toggleDone = (n: number) => {
        const already = (data.doneDays ?? []).includes(n);
        edit(d => {
            const doneDays = d.doneDays ?? [];
            const next = doneDays.includes(n) ? doneDays.filter(x => x !== n) : [...doneDays, n];
            const finished = days.length > 0 && days.every(x => next.includes(x.n));
            return {
                ...d,
                doneDays: next,
                startedAt: d.startedAt || today.key,
                finishedAt: finished ? (d.finishedAt || today.key) : undefined,
            };
        });
        if (!already) addDayWords(n);
    };
    const pickNav = (key: string) => { setSel(key); setOxTap(null); setRevMsg(''); setGrExam(false); edit(d => ({ ...d, sel: key })); };
    const markReview = (w: string, kind: 'known' | 'unknown') => edit(d => {
        const cur = d.review[sel] ?? { known: [], unknown: [] };
        const known = cur.known.filter(x => x !== w);
        const unknown = cur.unknown.filter(x => x !== w);
        if (kind === 'known' && !cur.known.includes(w)) known.push(w);
        if (kind === 'unknown' && !cur.unknown.includes(w)) unknown.push(w);
        return { ...d, review: { ...d.review, [sel]: { known, unknown } } };
    });
    const addMany = (items: { en: string; ar: string }[]) => edit(d => {
        const existing = new Set(d.words.map(w => w.en.toLowerCase()));
        let next = d.next;
        const add: Word[] = [];
        for (const it of items) {
            const key = it.en.toLowerCase();
            if (existing.has(key) || d.words.length + add.length >= MAX_WORDS) continue;
            add.push({ id: next++, en: it.en.slice(0, 40), ar: it.ar.slice(0, 60), uses: 0, own: true });
            existing.add(key);
        }
        return { ...d, words: [...add, ...d.words], next };
    });
    const addUnknown = () => {
        const items = revWords.filter(w => revState.unknown.includes(w.en) && !data.words.some(x => x.en.toLowerCase() === w.en.toLowerCase()));
        if (!items.length) { setRevMsg('كلهم موجودين في كلماتي بالفعل.'); return; }
        addMany(items);
        setRevMsg(`ضفت ${items.length} كلمة لكلماتي.`);
    };
    const onEnter = (e: React.KeyboardEvent) => { if (e.key === 'Enter') addWord(); };

    // Quietly pull the audio for the half of the level he is in, and only that half, so the
    // first tap on اسمع القطعة plays instead of waiting. Nothing from another level and nothing
    // from the other half of this one; the packs stay cached for as long as the page is open.
    useEffect(() => {
        if (!level || audioOff) return;
        const keys: string[] = [];
        const half = Math.ceil(days.length / 2);
        const dayNow = Math.min(Math.max(1, data.oxDay || 1), days.length || 1);
        const from = dayNow <= half ? 1 : half + 1;
        const to = dayNow <= half ? half : days.length;
        days.filter(d => d.n >= from && d.n <= to).forEach(d => d.passages.forEach(p => {
            keys.push(PASSAGE_AUDIO[p.id] || '');
            p.targets.forEach(w => keys.push(WORD_AUDIO[String(w).toLowerCase()] || ''));
        }));
        const id = window.setTimeout(() => prefetchKeys(keys.filter(Boolean), Number.POSITIVE_INFINITY), 900);
        return () => window.clearTimeout(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [level, data.oxDay, audioOff]);

    // Each level reopens on the day he last stood on, so the picker shows that day in its button.
    const lastDayOf = (d?: Data) => {
        const n = parseInt(String(d?.sel ?? '').replace(/^d/, ''), 10);
        return Number.isFinite(n) && n > 1 ? n : (d?.oxDay && d.oxDay > 1 ? d.oxDay : 1);
    };
    const lastDay: Record<Level, number> = {
        A1: lastDayOf(store.all.A1), A2: lastDayOf(store.all.A2),
        B1: lastDayOf(store.all.B1), B2: lastDayOf(store.all.B2),
        C1: lastDayOf(store.all.C1),
    };
    const goBack = () => { setLeftLevel(true); setLevel(null); };
    // Words he marked as not known, across every level, so the warm-up can put his own mistakes first.
    const wrongCounts: Record<string, number> = {};
    (['A1', 'A2', 'B1', 'B2', 'C1'] as Level[]).forEach(lv => {
        const rev = (store.all[lv] && store.all[lv].review) || {};
        Object.keys(rev).forEach(k => (rev[k] && rev[k].unknown ? rev[k].unknown : []).forEach(w => { wrongCounts[w] = (wrongCounts[w] || 0) + 1; }));
    });
    // The review of the stretch he is standing on, offered again from inside the level so tapping لا
    // once does not close the door on it.
    const [rev, setRev] = useState<{ seg: Seg; words: QuizWord[]; count: number } | null>(null);
    const [revStage, setRevStage] = useState<'offer' | 'review'>('offer');
    const prevSeg = level ? prevSegment(level, data.mid ? midDay(level) : 1) : null;
    // The warm-up only exists where there is a passage to carry it, so the button stays out of the
    // bar when there is nothing to open instead of sitting there doing nothing.
    const prevWords = useMemo(() => (prevSeg ? rankWords(segWords(prevSeg), wrongCounts) : []), [prevSeg?.level, prevSeg?.label]);
    const prevCount = prevSeg ? reviewCount(prevSeg, prevWords) : 0;
    const openPrevReview = () => {
        if (!prevSeg || prevCount < 4) return;
        setRev({ seg: prevSeg, words: prevWords, count: prevCount });
        setRevStage('offer');
    };
    if (!level || !days.length) return <LevelPicker onPick={(l, startDay) => setLevel(l, startDay)} startAtIntro={!leftLevel} lastDay={lastDay} audioOff={audioOff} onAudioToggle={toggleAudio} cloud={store.cloud} wrong={wrongCounts} onAddWord={(en, ar) => addWord(en, ar)} />;
    if (rev && revStage === 'review') return <ReviewScreen seg={rev.seg} words={rev.words} onAddWord={(en, ar) => addWord(en, ar)}
        onDone={() => { setRev(null); setRevStage('offer'); }} />;
    if (rev) return <ReviewOfferCard seg={rev.seg} count={rev.count}
        onReview={() => setRevStage('review')}
        onSkip={() => { setRev(null); setRevStage('offer'); }} />;
    // No account, no studying: a browser that still holds a chosen level from before is stopped
    // here rather than walking straight past the sign-in step.
    if (CAN_SIGN_IN && !store.cloud.uid && !store.cloud.skipped) return store.cloud.checking ? <CheckingCard /> : <SignInGate cloud={store.cloud} onDone={() => {}} />;

    const active = NAV.find(x => x.key === sel) ?? NAV[0];
    const day = days.find(d => d.n === active.from) ?? days[0];
    const dayWords = day.passages.reduce((s, p) => s + p.targets.length, 0);
    // The review passage for this day: words he met 3, 7 and 14 days back, inside the day he is
    // already on. It adds no day and none of its words count towards the day's new words.
    // B2 was merged from two parts: its second half keeps the passages written for part two, which
    // still sit under the old key, shifted by the 20 days that came before them.
    const spaced = level
        ? (SPACED[level]?.[String(day.n)] ?? (level === 'B2' && day.n > 20 ? SPACED['B2B']?.[String(day.n - 20)] : undefined))
        : undefined;
    const daySizes = days.map(d => d.passages.reduce((n, p) => n + p.targets.length, 0));
    const dayMin = Math.min(...daySizes), dayMax = Math.max(...daySizes);
    const dayRange = dayMin === dayMax ? String(dayMax) : `${dayMin} لـ ${dayMax}`;
    const isMonth = active.type === 'month';
    const isReview = active.type === 'review';
    const grammarRule = active.type === 'grammar' && active.rule ? ruleById(active.rule) : null;
    const revState = data.review[active.key] ?? { known: [], unknown: [] };
    const revGroups = isReview
        ? days.filter(d => d.n >= active.from && d.n <= active.to).map(d => ({
            n: d.n,
            words: d.passages.flatMap(p => p.targets.map(t => ({ en: t, ar: meaningOf(p, t) }))),
        }))
        : [];
    const revWords = revGroups.flatMap(g => g.words);
    // A merged level can carry two consolidation blocks on the same day boundary, one for each
    // half's words, so every matching block is used instead of only the first.
    const consolBlocks = isReview ? CONSOL.filter(c => c.after === active.to && (!c.level || c.level === level)) : [];
    const consolQs: Record<string, ConsolQ[]> = {};
    consolBlocks.forEach(b => b.passages.forEach(cp => { if (cp.qs && cp.qs.length) consolQs[cp.id] = cp.qs; }));
    const consolPassages: OxPassage[] = isReview
        ? consolBlocks.flatMap(b => b.passages).map(cp => {
            const ar: Record<string, string> = {};
            revGroups.forEach(g => g.words.forEach(w => { ar[w.en.toLowerCase()] = w.ar; }));
            const present = (cp.text.toLowerCase().match(/[a-z']+/g) ?? []).filter(t => ar[t]);
            return { id: cp.id, title: cp.title, topic: '', text: cp.text, targets: [...new Set(present)], ar };
        })
        : [];
    const doneDays = data.doneDays ?? [];
    const allDone = days.length > 0 && days.every(d => doneDays.includes(d.n));
    // Each level is split into two halves at a day boundary. Finishing the first half shows a
    // halfway screen, and the second half opens when he taps through it. Starting at the second
    // half already counts as open, because he never had the first half to finish here.
    const half = Math.ceil(days.length / 2);
    const firstHalf = days.filter(d => d.n <= half);
    const firstHalfDone = firstHalf.length > 0 && firstHalf.every(d => doneDays.includes(d.n));
    const halfOpen = !!data.halfOk || !!data.mid;
    const halfWords = firstHalf.reduce((n, d) => n + d.passages.reduce((m, p) => m + p.targets.length, 0), 0);
    const tests = data.tests ?? {};
    const halfOpenNow = halfOpen || !!tests.half;
    const gate = firstHalfDone && !halfOpenNow && !allDone;
    const levelIdx = level ? LEVEL_ORDER.indexOf(level) : 0;
    // Words he put in كلماتي himself, kept apart from the day words the page adds for him.
    // Older saved words carry no flag, so anything a finished day did not bring in counts as his.
    const autoWordSet = new Set<string>();
    (data.autoDays ?? []).forEach(n => {
        const d0 = days.find(x => x.n === n);
        d0?.passages.forEach(p => p.targets.forEach(t => autoWordSet.add(t.toLowerCase())));
    });
    const ownWords = data.words.filter(w => w.own || (!('own' in w) && !autoWordSet.has(w.en.toLowerCase()))).length;
    const poolOfDays = (ns: number[]) => partsPool([{ level: level as Level, days: ns }]);
    const half1Pool = poolOfDays(days.filter(d => d.n <= half).map(d => d.n));
    const half2Pool = poolOfDays(days.filter(d => d.n > half).map(d => d.n));
    const levelPool = poolOfDays(days.map(d => d.n));
    const cumParts = LEVEL_ORDER.slice(0, levelIdx + 1).map(l => ({ level: l, days: TRACKS[l].map(d => d.n) }));
    const cumPool = partsPool(cumParts);
    const hasCum = cumParts.length > 1;
    const passTest = (k: keyof Tests) => setData(d => ({ ...d, tests: { ...(d.tests ?? {}), [k]: true } }));
    // Words taken so far across all four tracks: a day counts once it is marked done or once
    // the material before his start was counted for it. The denominator is every word the page
    // holds, so the extra sections are in it too.
    const studiedWords = LEVEL_ORDER.reduce((n, l) => n + partWords({ level: l, days: store.all[l]?.doneDays ?? [] }), 0);
    const taken = LEVEL_ORDER.reduce((sum, l) => {
        const done = new Set(store.all[l]?.doneDays ?? []);
        carriedDays[l]?.forEach(n => done.add(n));
        return sum + partWords({ level: l, days: [...done] });
    }, 0);
    const carriedLevels = LEVEL_ORDER.filter(l => carriedBy[l]);
    const carriedWords = Math.max(0, taken - studiedWords);
    const dayDone = doneDays.includes(day.n);
    const sorted = [...data.words].sort((a, b) => Number(a.uses >= TARGET) - Number(b.uses >= TARGET));

    const pastedWord = tapped ? pastedMeaning(tapped) : null;

    return <FileCard lang="ar" dir="rtl">
        <div className="rts-backrow"><BackButton onClick={goBack} /></div>
        <div className="rts-backspace" aria-hidden="true" />
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header
            title={`مذاكرتي: ${dayRange} كلمة كل يوم`}
            fact={off ? 'السبت: يوم راحة' : `${DAY_NAMES[today.wd]}: ${FOCUS[today.wd]}`}
            factKnown={!off}
            intro={`كل يوم ${dayRange} كلمة في 3 لـ 4 قطع قصيرة. الكلمات اللي عليها خلفية هي كلمات اليوم، واضغط على أي كلمة تشوف معناها بالمصري، والمعنى بيفضل على الشاشة وانت بتنزل في القطعة لحد ما تدوس خلاص. عدّاد الخمس استخدامات هو اللي بيثبّت الكلمة.`}
        />

        <div className="rts-levelbar">
            <span className="rts-levelchip">مستوى {lvlName(level)}</span>
            {prevSeg && prevCount >= 4 && <button type="button" className="rts-levelswitch" onClick={openPrevReview}>مراجعة النص اللي فات</button>}
            <button type="button" className="rts-levelswitch" onClick={() => setLevel(null)}>تغيير المستوى</button>
        </div>
        {gate && <div className="rts-done-card">
            <p className="rts-done-hero">مبروك يا بطل، خلصت النص الأول من {level}، وانت دلوقتي جاهز تدخل النص التاني.</p>
            <div className="rts-done-nums">
                <Stat value={String(half)} label="يوم في النص الأول" />
                <Stat value={String(halfWords)} label="كلمة عدّت عليك" />
            </div>
            <p className="rts-done-extra">{ownWords > 0 ? `من عندك: ${ownWords} كلمة زيادة على القايمة الأساسية.` : 'لسه مضفتش كلمات من عندك. أي كلمة تضيفها هتظهر هنا لوحدها.'}</p>
            <p className="rts-hint">قبل ما النص التاني يفتح: اختبار قصير على كلمات النص الأول.</p>
            <TestGate key={'half1-' + level} title={'اختبار النص الأول من ' + level} words={half1Pool} count={HALF_QUESTIONS} onPass={() => { passTest('half'); pickNav('d' + (half + 1)); }} />
        </div>}
        {material.length > 0 && !data.carryLater && <CarryBlock
            parts={material}
            carry={data.carry}
            onChoice={() => setData(d => ({ ...d, carry: { how: 'choice' } }))}
            onTest={(score, total) => setData(d => ({ ...d, carry: { how: 'test', score, total } }))}
            onLater={() => setData(d => ({ ...d, carryLater: true }))}
        />}
        {allDone && !tests.half2 && <div className="rts-done-card">
            <p className="rts-done-hero">خلصت أيام {lvlName(level)} كلها. قبل ما المستوى يتحسب خلص، اختبار على كلمات النص التاني.</p>
            <TestGate key={'half2-' + level} title={'اختبار النص التاني من ' + level} words={half2Pool} count={HALF_QUESTIONS} onPass={() => passTest('half2')} />
        </div>}
        {allDone && tests.half2 && !tests.level && <div className="rts-done-card">
            <p className="rts-done-hero">دور اختبار المستوى كله: {levelPool.length} كلمة من أيام {lvlName(level)} كلها.</p>
            <TestGate key={'level-' + level} title={'اختبار مستوى ' + lvlName(level)} words={levelPool} count={LEVEL_QUESTIONS} onPass={() => passTest('level')} />
        </div>}
        {allDone && tests.half2 && tests.level && !tests.cum && hasCum && <div className="rts-done-card">
            <p className="rts-done-hero">آخر اختبار: تراكمي من {LEVEL_ORDER.slice(0, levelIdx + 1).map(lvlName).join(' و ')} مع بعض.</p>
            <TestGate key={'cum-' + level} title={'اختبار تراكمي'} words={cumPool} count={CUM_QUESTIONS} onPass={() => passTest('cum')} />
        </div>}
        {allDone && tests.half2 && tests.level && (tests.cum || !hasCum) && <LevelDone level={level} days={days.length} ownWords={ownWords} words={days.reduce((n, d) => n + d.passages.reduce((m, p) => m + p.targets.length, 0), 0)} startedAt={data.startedAt} finishedAt={data.finishedAt} onNext={l => setLevel(l, 1)} />}
        {data.mid && <Callout title="بدأت من نص المستوى" tone="note">الأيام اللي قبل النص موجودة زي ما هي تحت في الشرائط، ومش متعلمة كإنك خلصتها. ارجع لأي يوم تحبه.</Callout>}

        <div className="rts-topstack">
        <div className="rts-now">
            <span className="rts-now-label">انت في</span>
            <span className="rts-now-day">{isMonth ? 'مراجعة الشهر' : isReview ? `مراجعة الأيام ${active.from} إلى ${active.to}` : `اليوم ${day.n} من ${days.length}`}</span>
            <span className="rts-now-meta">{isMonth ? 'لسه هتتفتح' : isReview ? `${revWords.length} كلمة للمراجعة` : `${dayWords} كلمة في ${day.passages.length} قطع`}</span>
        </div>

        {data.carryLater && material.length > 0 && <div className="rts-carrybar">
            <FileButton variant="secondary" compact onClick={() => setData(d => ({ ...d, carryLater: false }))}>الكلمات الي فاتت</FileButton>
        </div>}
        {carriedLevels.length > 0 && <div className="rts-carrybar">
            <FileButton variant="secondary" compact onClick={() => { setCarryOpen(o => !o); setCarryPick(null); }}>حذف كلمات مستوى</FileButton>
        </div>}
        {carryMsg && <p className="rts-note" role="status">{carryMsg}</p>}
        {carryOpen && carriedLevels.length > 0 && <div className="rts-carry-choose" role="dialog" aria-label="حذف كلمات مستوى">
            {carryPick === null ? <>
                <p className="rts-carry-head">اختار المستوى اللي عايز تحذف كلماته</p>
                <div className="rts-carry-actions">
                    {carriedLevels.map(l => <FileButton key={l} variant="secondary" compact onClick={() => setCarryPick(l)}>{l}</FileButton>)}
                    <FileButton variant="secondary" compact onClick={() => setCarryOpen(false)}>إلغاء</FileButton>
                </div>
            </> : <>
                <p className="rts-carry-head">هتحذف كلمات {[carryPick, ...LEVEL_ORDER.slice(LEVEL_ORDER.indexOf(carryPick) + 1)].join(' و')} من العدّاد.</p>
                <p className="rts-hint">الكلمات دي هترجع "لسه مش محسوبة" في مستواها، وتقدر تضيفها أو تختبرها من تاني وقت ما تحب.</p>
                <div className="rts-carry-actions">
                    <FileButton variant="primary" compact onClick={() => {
                        const l = carryPick;
                        const gone = [l, ...LEVEL_ORDER.slice(LEVEL_ORDER.indexOf(l) + 1)];
                        gone.forEach(x => store.setCarry(x, undefined, undefined));
                        setCarryMsg('اتحذفت كلمات ' + gone.join(' و ') + ' من العدّاد.');
                        setCarryOpen(false); setCarryPick(null);
                    }}>احذف</FileButton>
                    <FileButton variant="secondary" compact onClick={() => setCarryPick(null)}>إلغاء</FileButton>
                </div>
            </>}
        </div>}
        <div className="rts-taken">
            <span className="rts-taken-label">كلمة خدتها من الـ{PAGE_WORDS} كلمة اللي في الصفحة</span>
            <div className="rts-taken-top">
                <span className="rts-taken-num" dir="ltr">{taken}<span className="rts-taken-of"> / {PAGE_WORDS}</span></span>
            </div>
            <div className="rts-taken-bar" role="img" aria-label={`خدت ${taken} من ${PAGE_WORDS} كلمة`}><span style={{ width: `${taken ? Math.max(1, Math.round((taken / PAGE_WORDS) * 100)) : 0}%` }} /></div>
            <div className="rts-own">
                <span className="rts-own-label">كلماتك من عندك</span>
                <span className="rts-own-num" dir="ltr">{ownWords}</span>
                <span className="rts-own-unit">برّه الـ{PAGE_WORDS}</span>
            </div>
            <p className="rts-taken-note">بيتحسب من الأيام اللي علّمتها خلصت، في المستويات كلها. الأيام فيها {TRACK_WORDS} كلمة.</p>
            <p className="rts-taken-extra">دول القايمة الأساسية. كلماتك من عندك بتتحسب لوحدها، ومش جوه الـ{PAGE_WORDS}.</p>
            <p className="rts-taken-point">لو عايز امتحان شامل يحدد مستواك بدقة انزل في <span className="rts-nw">آخر الصفحة 👇</span></p>
            {carriedWords > 0 && <div className="rts-taken-tags">
                <span className="rts-taken-tags-label">منهم {carriedWords} كلمة من غير مذاكرة:</span>
                {carriedLevels.map(l => <span key={l} className={carriedBy[l] === 'choice' ? 'rts-tag is-choice' : 'rts-tag is-test'}>{carriedDays[l] && carriedDays[l]!.size < TRACKS[l].length ? `${l} (${carriedDays[l]!.size} يوم)` : l} · {carriedBy[l] === 'choice' ? 'بالاختيار' : 'بالاختبار'}</span>)}
            </div>}
        </div>

        <div className="rts-stats">
            <Stat value={off ? 'راحة' : `${doneToday.length} من ${STEPS.length}`} label="خطوات النهارده" />
            <Stat value={String(mastered)} label="كلمة خلصت 5 استخدامات" />
            <Stat value={String(daysDone)} label="يوم مذاكرة كامل" />
            <Stat value={String(knownSet.size)} label="كلمة عارفها" />
        </div>
        </div>

        <Group label="النهارده" heading="جلسة النهارده">
            {off
                ? <Callout title="النهارده راحة" tone="note">السبت إجازة في خطتك. ممكن تفتح القطع وتراجعها لو حابب، بس مش لازم.</Callout>
                : <>
                    <div className="rts-progress">
                        <div className="rts-progress-head">
                            <span className="rts-progress-count">{doneToday.length} من {STEPS.length} خطوات</span>
                            <span>{totalMin} دقيقة في اليوم</span>
                        </div>
                        <Meter n={doneToday.length} total={STEPS.length} />
                    </div>
                    <div className="rts-steps">
                        {STEPS.map(s => {
                            const on = doneToday.includes(s.id);
                            return <button key={s.id} type="button" className={on ? 'rts-step is-on' : 'rts-step'} aria-pressed={on} onClick={() => toggleStep(s.id)}>
                                <span className="rts-step-num" aria-hidden="true">{on ? '✓' : s.id}</span>
                                <span className="rts-step-body">
                                    <span className="rts-step-top"><strong className="rts-step-title">{s.title}</strong><span className="rts-min">{s.min} دقيقة</span></span>
                                    <span className="rts-step-text">{s.text}</span>
                                </span>
                            </button>;
                        })}
                    </div>
                </>}
        </Group>

        <Group label="أيام أكسفورد" heading={`${dayRange} كلمة في اليوم`}>
            <p className="rts-hint">{days.length} يوم، كل يوم {dayRange} كلمة مختلفة على 3 لـ 4 قطع قصيرة، ومفيش قطعة بتتكرر في يوم تاني. الأيام مرتبة من الأسهل للأصعب، والكلمات اللي عليها خلفية هي كلمات اليوم. وبعد كل 5 أيام في مراجعة: قطع كبيرة من كلمات الخمس أيام + امتحان. ولما نكمل {days.length} يوم هيبقى في مراجعة شاملة وامتحان على المستوى كله.</p>
            <div className="rts-days" role="group" aria-label="أيام القطع">
                {NAV.map(it => {
                    const locked = gate && it.from > half;
                    return <button
                        key={it.key}
                        type="button"
                        disabled={locked}
                        className={['rts-day', it.type === 'review' ? 'is-rev' : '', it.type === 'grammar' ? 'is-gr' : '', it.key === active.key ? 'is-on' : '', locked ? 'is-locked' : ''].filter(Boolean).join(' ')}
                        aria-pressed={it.key === active.key}
                        onClick={() => pickNav(it.key)}
                    >{it.label}{it.type === 'day' && doneDays.includes(it.from) ? ' ✓' : ''}</button>;
                })}
            </div>
            {grammarRule
                ? (grExam
                    ? <GrammarExamBody rule={grammarRule} onBack={() => setGrExam(false)} />
                    : <GrammarRuleBlock rule={grammarRule} onExam={() => setGrExam(true)} />)
                : isMonth
                ? <Callout title="مراجعة الشهر لسه" tone="note">المراجعة الشاملة والامتحان على المستوى كله هيتفتحوا لما نكمل {days.length} يوم. لحد ساعتها خليك على الأيام والمراجعات اللي بعد كل 5 أيام: قطع كبيرة من كلماتك + امتحان.</Callout>
                : isReview
                ? <ReviewBlock
                    from={active.from}
                    to={active.to}
                    groups={revGroups}
                    state={revState}
                    msg={revMsg}
                    consol={consolPassages}
                    qs={consolQs}
                    onMark={markReview}
                    onAddOne={(w, a) => addWord(w, a)}
                    onAddUnknown={addUnknown}
                    onAddMany={addMany}
                />
                : <>
                    <p className="rts-hint">{day.note}</p>
                    <div className="rts-help-row">
                        <FileButton variant="secondary" onClick={() => setDayHelp(h => !h)}>شرح استخدام القطع</FileButton>
                    </div>
                    {dayHelp && <div className="rts-help" role="region" aria-label="شرح استخدام القطع">
                        <ul className="rts-help-steps">
                            <li>١. اسمع القطعة الأول وكلماتها مخفية.</li>
                            <li>٢. اسمع القطعة تاني وافتح كلماتها.</li>
                            <li>٣. بعد كده اختبر نفسك.</li>
                        </ul>
                    </div>}
                    {spaced && <div className="rts-spaced">
                        <div className="rts-spaced-head">
                            <span className="rts-spaced-title">مراجعة كلمات من أيام فاتت</span>
                            <span className="rts-spaced-note">قطعة زيادة، مش من كلمات النهاردة</span>
                        </div>
                        <p className="rts-hint">الكلمات اللي فيها كلها من أيام فاتت (3 و7 و14 يوم لورا)، عشان ترجعلك تاني. مش محسوبة في كلمات اليوم.</p>
                        <OxCard
                            key={spaced.id}
                            p={spaced}
                            onKnow={saveSub}
                            inlineAr={level === 'A1'}
                            tapped={oxTap && oxTap.pid === spaced.id ? oxTap.word : null}
                            onTap={w => setOxTap(w ? { pid: spaced.id, word: w } : null)}
                            onAdd={(w, a) => addWord(w, a)}
                        />
                    </div>}
                    {day.passages.map(p => <OxCard
                        key={p.id}
                        p={p}
                        qs={PASSAGE_QS[p.id]}
                        onKnow={saveSub}
                        inlineAr={level === 'A1'}
                        tapped={oxTap && oxTap.pid === p.id ? oxTap.word : null}
                        onTap={w => setOxTap(w ? { pid: p.id, word: w } : null)}
                        onAdd={(w, a) => addWord(w, a)}
                    />)}
                    <div className="rts-done">
                        <span className="rts-done-q">خلصت اليوم ده؟</span>
                        <FileButton variant={dayDone ? 'secondary' : 'primary'} compact onClick={() => toggleDone(day.n)}>{dayDone ? 'شيل علامة اليوم' : 'علّم اليوم كخلص'}</FileButton>
                        {dayDone && <span className="rts-done-note">الـ{dayWords} كلمة بتوعه محسوبين فوق</span>}
                    </div>
                    <Callout title="ليه الكلمات متعلّمة" tone="note">الكلمات اللي عليها خلفية هي كلمات اليوم الـ{dayWords}، وكلها من قائمة أكسفورد. باقي الكلمات في القطعة برضه بتتضغط لو حابب تعرف معناها.</Callout>
                </>}
        </Group>

        <Group label="نص من عندي" heading="الصق نص إنجليزي">
            <p className="rts-hint">لو عندك نص من كتابك أو من أي صفحة، الصقه هنا واضغط على أي كلمة تشوف معناها.</p>
            <label className="rts-label">النص (لحد 1500 حرف)
                <textarea className="rts-input rts-area" dir="ltr" lang="en" rows={5} maxLength={1500} value={mine} onChange={e => { setMine(e.target.value); setTapped(null); }} placeholder="Paste English text here" />
            </label>
            {!mine.trim() && <p className="rts-hint">لسه مفيش نص.</p>}
            {mine.trim() && <div className="rts-reader">
                <p className="rts-passage" dir="ltr" lang="en">
                    {mine.split(/([A-Za-z']+)/).map((t, i) => /^[A-Za-z']+$/.test(t)
                        ? <button key={i} type="button" className={tapped === t.toLowerCase() ? 'rts-tap is-on' : 'rts-tap'} onClick={() => { void lookup(t.toLowerCase()); }}>{t}</button>
                        : <span key={i}>{t}</span>)}
                </p>
                {tapped && pastedWord && <div className="rts-meaning" role="status">
                    <bdi className="rts-en" dir="ltr">{tapped}</bdi>
                    {pastedWord.text && <span className="rts-meaning-ar">{pastedWord.text}</span>}
                    {pastedWord.note && <span className="rts-note">{pastedWord.note}</span>}
                    <div className="rts-meaning-actions">
                        {pastedWord.text && <FileButton variant="secondary" compact onClick={() => addWord(tapped, pastedWord.text!.split(' / ')[0])}>ضيفها لكلماتي</FileButton>}
                        {online[tapped]?.state === 'error' && <FileButton variant="secondary" compact onClick={() => { setOnline(o => { const n = { ...o }; delete n[tapped]; return n; }); void lookup(tapped); }}>جرب تاني</FileButton>}
                    </div>
                </div>}
                <div className="rts-reader-foot">
                    <FileButton variant="secondary" compact onClick={speak}>اسمع النص</FileButton>
                    {speakMsg && <p className="rts-msg" role="status">{speakMsg}</p>}
                </div>
            </div>}
            <Callout title="الترجمة" tone="note">كلمات الأيام السابقة مترجمة بإيدي وشغالة من غير نت. النص اللي تلزقه انت بيترجم من النت، وده ترجمة آلية ممكن تغلط.</Callout>
            {EXTRAS[level].length > 0 && <div className="rts-extras">
                <div className="rts-extras-head">
                    <b>كلمات إضافية من قائمة {level}</b>
                    <span className="rts-extras-count">{EXTRAS[level].length} كلمة</span>
                </div>
                <p className="rts-hint">الكلمات دي من قائمة {level} بس مش جزء من أيام المستوى، ومش بتتحسب في تقدمك. الكلمة لوحدها مش بتعلّم حاجة، فكل واحدة هنا معاها جملة توضحها.</p>
                <div className="rts-extras-list">{EXTRAS[level].map(x => <ExtraCard key={x.w} x={x} />)}</div>
            </div>}
        </Group>

        <Group label="الكلمات" heading="كلماتي الجديدة">
            <div className="rts-form">
                <div className="rts-form-fields">
                    <label className="rts-label">الكلمة بالإنجليزي
                        <input className="rts-input" dir="ltr" lang="en" autoCapitalize="none" autoCorrect="off" value={en} maxLength={40} onChange={e => setEn(e.target.value)} onKeyDown={onEnter} placeholder="مثلاً: improve" />
                    </label>
                    <label className="rts-label">معناها (اختياري)
                        <input className="rts-input" dir="rtl" lang="ar" value={ar} maxLength={60} onChange={e => setAr(e.target.value)} onKeyDown={onEnter} placeholder="مثلاً: يحسّن" />
                    </label>
                </div>
                <div className="rts-form-foot">
                    <FileButton variant="primary" onClick={() => addWord()}>ضيف الكلمة</FileButton>
                    {msg && <p className="rts-msg" role="status">{msg}</p>}
                </div>
            </div>

            {data.words.length === 0
                ? <Paragraph>لسه مفيش كلمات. اضغط على أي كلمة في قطع اليوم وضيفها من هنا، أو اكتبها فوق.</Paragraph>
                : <div className="rts-words">
                    {sorted.map(w => {
                        const done = w.uses >= TARGET;
                        return <div key={w.id} className={done ? 'rts-word is-done' : 'rts-word'}>
                            <div className="rts-word-head">
                                <bdi className="rts-en" dir="ltr">{w.en}</bdi>
                                {w.ar && <span className="rts-ar">{w.ar}</span>}
                                {done && <span className="rts-badge">خلصت</span>}
                            </div>
                            {w.s && <p className="rts-word-sentence" dir="ltr" lang="en">{w.s}</p>}
                            <div className="rts-word-meter">
                                <Meter n={w.uses} total={TARGET} />
                                <span className="rts-count">{done ? '5 من 5' : `${w.uses} من ${TARGET}`}</span>
                            </div>
                            <div className="rts-word-actions">
                                <FileButton variant={done ? 'secondary' : 'primary'} compact onClick={() => bump(w.id, 1)}>{done ? 'استخدمتها تاني' : 'استخدمتها بصوتي'}</FileButton>
                                <FileButton variant="ghost" compact onClick={() => bump(w.id, -1)}>رجّع واحدة</FileButton>
                                <FileButton variant="ghost" compact onClick={() => remove(w.id)}>{armed === w.id ? 'اضغط تاني للمسح' : 'امسح'}</FileButton>
                            </div>
                        </div>;
                    })}
                </div>}
            <Callout title="اضغط بأمانة" tone="note">الصفحة مش بتسمعك. اضغط "استخدمتها بصوتي" بس لما تقول الكلمة فعلاً في جملة من عندك.</Callout>
        </Group>

        <AudioToggle off={audioOff} onToggle={toggleAudio} />
        <div className="rts-efset">
            <a className="rts-efset-btn" href="https://www.efset.org/ef-set-50/" target="_blank" rel="noopener noreferrer" aria-label="افتح امتحان EF SET الشامل في تاب جديد"><span>EF SET</span></a>
            <p className="rts-efset-note">امتحان شامل من EF، بيفتح في تاب جديد.</p>
        </div>
        <Closing>{saved.ready ? 'تقدمك بيتحفظ على الجهاز في المتصفح ده لوحده.' : 'استنى ثانية...'}</Closing>
    </FileCard>;
}
