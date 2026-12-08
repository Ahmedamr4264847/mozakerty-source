import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ALTS } from './alts';
import { OX, type OxDay, type OxPassage } from './oxfordData';
import { CONSOL, type ConsolQ } from './consolidation';
import { EXTRAS, LEVEL_INFO, LEVEL_ORDER, TEST_Q, TRACKS, type Level } from './tracks';
import { EXTRA_AUDIO, PASSAGE_AUDIO, WORD_AUDIO } from './audioPacks';
import { play, prefetchKeys, setWarmEnabled, warm, type Player } from './audio';
import { phoneSpeak } from './speech';
import { Callout, Closing, FileButton, FileCard, Group, Header, Paragraph, useLocalState } from '@instinct/files';

type Word = { id: number; en: string; ar: string; uses: number; own?: boolean };
type ReviewState = { known: string[]; unknown: string[] };
// A level can count the material before the day he started on: either he claimed those words
// (choice) or earned them in a short test. The record says which, so the counter shows the two
// apart. Which words that is comes from his starting point, not from the record.
type Carry = { how: 'test' | 'choice'; score?: number; total?: number };
// Gates he has passed: the test at the end of each half, then the level's own test and the
// cumulative one. The level only counts as finished when all of them are done.
type Tests = { half?: boolean; half2?: boolean; level?: boolean; cum?: boolean };
type Data = { words: Word[]; next: number; days: Record<string, number[]>; oxDay: number; sel: string; review: Record<string, ReviewState>; doneDays: number[]; known: string[]; autoDays: number[]; level?: Level | null; startedAt?: string; finishedAt?: string; carry?: Carry; carryLater?: boolean; tests?: Tests };

const TARGET = 5;
// Entries in the C1 section of the Oxford 5000 by CEFR level PDF, counted from the list itself.
const C1_WORDS = 1313;
const MAX_WORDS = 800;
// Every count the page shows is computed from what is actually here: no round numbers and
// nothing aspirational. TRACK_WORDS are the words taught in the days; the extra section at
// the end of each level is counted on its own.
const TRACK_WORDS = LEVEL_ORDER.reduce((n, l) => n + LEVEL_INFO[l].words, 0);
const EXTRA_WORDS = LEVEL_ORDER.reduce((n, l) => n + EXTRAS[l].length, 0);
const PAGE_WORDS = TRACK_WORDS + EXTRA_WORDS;
const PAGE_DAYS = LEVEL_ORDER.reduce((n, l) => n + LEVEL_INFO[l].days, 0);
const EMPTY: Data = { words: [], next: 1, days: {}, oxDay: 1, sel: 'd1', review: {}, doneDays: [], known: [], autoDays: [], level: null };

// Swap a word he already knows for the alternate written for that exact slot, so the
// sentence still reads as normal English and the new word is still an Oxford 3000 word.
function applyKnown(p: OxPassage, known: Set<string>): { p: OxPassage; changed: boolean } {
    const alts = ALTS[p.id];
    if (!alts) return { p, changed: false };
    let text = p.text;
    let changed = false;
    const targets = [...p.targets];
    const ar: Record<string, string> = { ...p.ar };
    for (const w of p.targets) {
        if (!known.has(w.toLowerCase())) continue;
        const a = alts[w];
        if (!a) continue;
        if (a.s) {
            const parts = text.match(/[^.]+?\.\s*|[^.]+$/g) || [text];
            const at = parts.findIndex(x => new RegExp('\\b' + w + '\\b', 'i').test(x));
            if (at < 0) continue;
            parts[at] = a.s + ' ';
            text = parts.join('').replace(/\s+$/, '');
        } else {
            text = text.replace(new RegExp('\\b' + w + '\\b', 'gi'), m => (m[0] === m[0].toUpperCase() ? a.w[0].toUpperCase() + a.w.slice(1) : a.w));
        }
        const i = targets.indexOf(w);
        if (i >= 0) targets[i] = a.w;
        ar[a.w] = a.ar;
        changed = true;
    }
    return { p: { ...p, text, targets, ar }, changed };
}

const STEPS = [
    { id: 1, title: 'اسمع القطع', min: 10, text: 'اسمع قطع اليوم التلاتة من غير ما تبص على النص. اسمع كل واحدة مرتين.' },
    { id: 2, title: 'قلّد النطق', min: 15, text: 'اسمع جملة وقولها بصوت عالي بنفس النغمة والسرعة. كرر لحد ما تبقى زيها.' },
    { id: 3, title: 'اقرا واختار كلماتك', min: 10, text: 'اقرا القطع التلاتة. الكلمات اللي عليها خلفية هي كلمات اليوم، اضغط على أي واحدة تشوف معناها.' },
    { id: 4, title: 'استخدم كل كلمة في كلامك', min: 20, text: 'قول جمل من عندك بكل كلمة بصوتك. كل مرة تستخدمها فعلاً اضغط زرار الكلمة في كلماتي.' },
    { id: 5, title: 'راجع', min: 5, text: 'بص على كلمات اليوم وقول كل واحدة في جملة تانية.' },
];

const FOCUS = ['قواعد', 'سمع', 'قراءة', 'كتابة', 'كلام', 'مراجعة'];
const DAY_NAMES = ['الأحد', 'الإثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];

const PATH = [
    { level: 'A2', from: 0, note: 'مكانك دلوقتي' },
    { level: 'B1', from: 100, note: '' },
    { level: 'B2', from: 250, note: '' },
    { level: 'C1', from: 450, note: '' },
];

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

type NavItem = { key: string; label: string; type: 'day' | 'review' | 'month'; from: number; to: number };

const MONTH_DAYS = 30;

function buildNav(days: OxDay[]): NavItem[] {
    const items: NavItem[] = [];
    days.forEach(d => {
        items.push({ key: 'd' + d.n, label: d.label, type: 'day', from: d.n, to: d.n });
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

function OxCard({ p, p0, tapped, onTap, onAdd, onKnow, changed = false, glossary = true, prefetch = true, inlineAr = false }: { p: OxPassage; p0: OxPassage; tapped: string | null; onTap: (w: string | null) => void; onAdd: (en: string, ar: string) => void; onKnow?: (w: string) => void; changed?: boolean; glossary?: boolean; prefetch?: boolean; inlineAr?: boolean }) {
    const [speakMsg, setSpeakMsg] = useState('');
    const [playing, setPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [wordMsg, setWordMsg] = useState('');
    const [wordState, setWordState] = useState<'idle' | 'loading' | 'playing'>('idle');
    const passage = useRef<{ stop: () => void } | null>(null);
    const word = useRef<{ stop: () => void } | null>(null);
    const targets = new Set(p.targets);
    // Each word carries the punctuation that follows it, so a full stop never wraps onto
    // the next line on its own when the word is a highlighted button.
    const pieces: { w?: string; tail?: string; text?: string }[] = [];
    {
        const tokens = p.text.split(/([A-Za-z']+)/);
        for (let i = 0; i < tokens.length; i++) {
            const t = tokens[i];
            if (!t) continue;
            if (/^[A-Za-z']+$/.test(t)) {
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
    // After "عارفها" the panel follows the word that is now in the passage, not the old one.
    const [swap, setSwap] = useState<{ from: string; to: string } | null>(null);
    const [flash, setFlash] = useState<string | null>(null);
    const flashTimer = useRef<number | null>(null);
    useEffect(() => { setSwap(null); }, [tapped]);
    // A note from the last word's audio ("التسجيل مشتغلش...") must not follow him to the next word.
    useEffect(() => {
        setWordMsg('');
        setWordState('idle');
        if (word.current) { word.current.stop(); word.current = null; }
    }, [tapped]);
    useEffect(() => () => { if (flashTimer.current) window.clearTimeout(flashTimer.current); }, []);
    const shown = swap ? swap.to : tapped;
    const shownAr = shown ? meaningOf(p, shown) : '';
    const passageAudio = PASSAGE_AUDIO[p.id];
    const wordAudio = shown ? (WORD_AUDIO[shown] ?? WORD_AUDIO[shown.toLowerCase()]) : undefined;
    const alt = tapped && p0 && ALTS[p0.id] ? ALTS[p0.id][tapped] : undefined;
    const canKnow = !!(tapped && !swap && alt);
    // Plain words (not one of the day's 30) can be saved to كلماتي; a stored meaning is used
    // when the page has one, otherwise the same live Google Translate lookup the pasted-text
    // section uses. Nothing is added without a meaning.
    const [gloss, setGloss] = useState<{ state: 'idle' | 'loading' | 'ok' | 'error'; text: string }>({ state: 'idle', text: '' });
    useEffect(() => { setGloss({ state: 'idle', text: '' }); }, [tapped]);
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
        onKnow?.(tapped);
        setSwap({ from: tapped, to: alt.w });
        setFlash(alt.w.toLowerCase());
        if (flashTimer.current) window.clearTimeout(flashTimer.current);
        flashTimer.current = window.setTimeout(() => setFlash(null), 2400);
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
        if (!passageAudio || changed) {
            const r = phoneSpeak(p.text, 0.8);
            setSpeakMsg(r.ok ? (changed ? 'القطعة دي فيها كلمة اتغيّرت، فبسمعك بصوت التليفون.' : '') : r.msg);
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
                    className={[targets.has(piece.w.toLowerCase()) ? 'rts-ox-word' : 'rts-ox-plain', tapped === piece.w.toLowerCase() ? 'is-on' : '', flash && piece.w.toLowerCase() === flash ? 'is-flash' : ''].join(' ').trim()}
                    onClick={() => onTap(tapped === piece.w.toLowerCase() ? null : piece.w.toLowerCase())}
                >{piece.w}{piece.tail}</button>
                : <span key={i}>{piece.text}</span>)}
            {inlineAr && p.targets.length > 0 && <span className="rts-inline-glosses" aria-hidden="true">{p.targets.map(t => <span key={t} className="rts-inline-gloss"><bdi dir="ltr">{t}</bdi> {meaningOf(p, t)}</span>)}</span>}
        </p>
        {tapped && <div className="rts-meaning" role="status">
            <div className="rts-meaning-top">
                <bdi className="rts-en" dir="ltr">{shown}</bdi>
                <button type="button" className="rts-say" onClick={() => speakWord(shown as string)} aria-label={`اسمع نطق ${shown}`}>{wordState === 'loading' ? 'بيجيب الصوت...' : wordState === 'playing' ? 'بيشتغل... دوس توقف' : 'اسمع النطق'}</button>
            </div>
            {wordState === 'loading' && <span className="rts-loading-note">لحظة، بجهّز الصوت...</span>}
            {wordMsg && <span className="rts-note">{wordMsg}</span>}
            {shownAr && <span className="rts-meaning-ar">{shownAr}</span>}
            {swap && <span className="rts-swap-note">بدلنا <bdi dir="ltr">{swap.from}</bdi> بـ <bdi dir="ltr">{swap.to}</bdi>، والكلمة الجديدة اتعلّمت في القطعة.</span>}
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
        </div>}
        {glossary && <ul className="rts-ox-list">
            {p.targets.map(t => <li key={t}><bdi className="rts-en" dir="ltr">{t}</bdi><span className="rts-ox-ar">{meaningOf(p, t)}</span></li>)}
        </ul>}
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
    const answered = qList.filter(q => picked[q.key] !== undefined);
    const right = qList.filter(q => picked[q.key] === q.a);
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
            <p className="rts-hint">قطعة طويلة فيها أغلب الكلمات اللي خدتها في الأيام دي. اقراها الأول وبعدين جاوب على أسئلتها. دوس على أي كلمة عليها خلفية تشوف معناها.</p>
            {consol.map(p => {
                const pq = qs[p.id] ?? [];
                return <div key={p.id}>
                    <OxCard p={p} p0={p} glossary={false} prefetch={false}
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
                                {q.opts.map((opt, oi) => {
                                    const isRight = oi === q.a;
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
                <p className="rts-exam-score">جبت <b>{quiz.length - wrong.length}</b> من {quiz.length}</p>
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
                    <p className="rts-exam-score">جبت <b>{score}</b> من {quiz.length}</p>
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
            : `عدّيت اختبار ${carry.total} سؤال بنتيجة ${carry.score} من ${carry.total}، فـ${total} كلمة اتحسبت.`}</p>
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
                <p className="rts-exam-score">جبت <b>{score}</b> من {quiz.length}</p>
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

type Store = {
    data: Data;
    setData: (next: Data | ((d: Data) => Data)) => void;
    setLevel: (level: Level | null, startDay?: number) => void;
    saved: { ready: boolean };
    all: Record<Level, Data>;
    setCarry: (l: Level, carry: Carry | undefined, later?: boolean) => void;
};

// The host saves one small value per key (about 16KB each), so each level track keeps its
// own keys: switching level never writes over another level's progress.
type Core = { next: number; oxDay: number; sel: string; days: Record<string, number[]>; doneDays: number[]; autoDays: number[]; mid?: boolean; startedAt?: string; finishedAt?: string; carry?: Carry; carryLater?: boolean; tests?: Tests };
const EMPTY_CORE: Core = { next: 1, oxDay: 1, sel: 'd1', days: {}, doneDays: [], autoDays: [] };
const WORD_CHUNK = 200;
const CHUNKS = 4;

function useLevelStore(lv: Level) {
    const pre = 'rts.v2.' + lv + '.';
    const [core, setCore, sCore] = useLocalState<Core>(pre + 'core', EMPTY_CORE);
    const [c0, setC0, k0] = useLocalState<Word[]>(pre + 'words.0', []);
    const [c1, setC1, k1] = useLocalState<Word[]>(pre + 'words.1', []);
    const [c2, setC2, k2] = useLocalState<Word[]>(pre + 'words.2', []);
    const [c3, setC3, k3] = useLocalState<Word[]>(pre + 'words.3', []);
    const [known, setKnown, kK] = useLocalState<string[]>(pre + 'known', []);
    const [review, setReview, kR] = useLocalState<Record<string, ReviewState>>(pre + 'review', {});

    const chunks = [c0, c1, c2, c3];
    const setters = [setC0, setC1, setC2, setC3];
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
    const ready = !!(sCore.ready && k0.ready && k1.ready && k2.ready && k3.ready && kK.ready && kR.ready);
    return { data, setData, ready };
}

function HostStore({ render }: { render: (store: Store) => React.ReactElement }) {
    const [ui, setUi, sUi] = useLocalState<{ level: Level | null }>('rts.v2.ui', { level: null });
    const a1 = useLevelStore('A1');
    const a2 = useLevelStore('A2');
    const b1 = useLevelStore('B1');
    const b2 = useLevelStore('B2');
    const byLevel = { A1: a1, A2: a2, B1: b1, B2: b2 };
    // The chosen level is held in React state so the screen changes on the tap itself; the
    // saved value only decides what the page opens on next time.
    const [level, setLevelState] = useState<Level | null>(null);
    const pulled = useRef(false);
    useEffect(() => {
        if (pulled.current || !sUi.ready) return;
        pulled.current = true;
        const l = ui && ui.level;
        if (l === 'A1' || l === 'A2' || l === 'B1' || l === 'B2') setLevelState(l);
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
    const all = { A1: a1.data, A2: a2.data, B1: b1.data, B2: b2.data };
    const setCarry = (l: Level, carry: Carry | undefined, later?: boolean) => {
        byLevel[l].setData(d => ({ ...d, carry, carryLater: later }));
    };
    return render({ data, setData, setLevel, saved, all, setCarry });
}

function MemoryStore({ render }: { render: (store: Store) => React.ReactElement }) {
    const [data, setData] = useState<Data>(EMPTY);
    const saved = useRef({ ready: true });
    const setLevel = (l: Level | null, startDay?: number) => setData(d => ({ ...d, level: l, sel: l && startDay ? 'd' + startDay : d.sel, oxDay: startDay ?? d.oxDay, mid: !!startDay && startDay > 1 }));
    const all = { A1: data, A2: data, B1: data, B2: data };
    return render({ data, setData, saved: saved.current, setLevel, all });
}

// If the host's storage hook throws (blocked storage in an in-app browser, or a missing API),
// the page still starts: it falls back to memory and keeps working for this visit.
class StoreBoundary extends React.Component<{ fallback: () => React.ReactElement; children: React.ReactNode }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch(e: any) { console.error('rts-store-fallback', e && (e.stack || e.message || String(e))); }
    render() { return this.state.failed ? this.props.fallback() : this.props.children; }
}

export function App() {
    return (
        <StoreBoundary fallback={() => <MemoryStore render={s => <AppInner store={s} />} />}>
            <HostStore render={s => <AppInner store={s} />} />
        </StoreBoundary>
    );
}


const NEXT_LEVEL: Record<Level, Level | null> = { A1: 'A2', A2: 'B1', B1: 'B2', B2: null };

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
        <p className="rts-done-hero">مبروك يا بطل، قدرت تخلص المستوى {level}{when ? ' ' + when : ''}، وانت دلوقتي جاهز تدخل المستوى اللي بعده.</p>
        <div className="rts-done-nums">
            <Stat value={String(words)} label="كلمة عدّت عليك" />
            <Stat value={String(days)} label="يوم خلصتهم" />
            {span > 0 && <Stat value={String(span)} label="يوم من البداية" />}
        </div>
        <p className="rts-done-extra">{ownWords > 0 ? `من عندك: ${ownWords} كلمة زيادة على القايمة الأساسية.` : 'لسه مضفتش كلمات من عندك. أي كلمة تضيفها هتظهر هنا لوحدها.'}</p>
        {next
            ? <div className="rts-level-actions"><FileButton variant="primary" compact onClick={() => onNext(next)}>ابدأ مستوى {next}</FileButton></div>
            : <p className="rts-done-hero">خلصت كل المستويات اللي عندنا. اللي بعده هو Oxford 5000: قسم C1 فيه {C1_WORDS} كلمة، ولسه مش مبني هنا.</p>}
    </div>;
}

// A level is split into two halves at a day boundary; this is the first day of the second
// half, which is also the day the "من النص" start opens on.
function midDay(l: Level): number {
    const info = LEVEL_INFO[l];
    return Math.max(1, Math.ceil(info.days / 2) + 1);
}

function LevelTest({ onDone, onBack }: { onDone: (l: Level, mid: boolean) => void; onBack: () => void }) {
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState<string | null>(null);
    const [answers, setAnswers] = useState<{ level: Level; ok: boolean }[]>([]);
    const q = TEST_Q[step];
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
                {q.opts.map(opt => {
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
            <p className="rts-intro-lead">قائمة أكسفورد 3000 (الصفحة دي فيها منها <bdi dir="ltr">{PAGE_WORDS}</bdi> بالظبط) هي الكلمات الأساسية في الإنجليزي. أكسفورد عملتها بعد ما فحصت أكتر من مليارين كلمة من الكلام والكتابة الحقيقية، وطلعت منها الكلمات اللي بتتكرر أكتر وبتغطي الاستخدام اليومي.</p>
            <div className="rts-intro-block">
                <p className="rts-intro-kicker">أربع مراحل</p>
                <h2 className="rts-intro-head">الكلمات مقسومة على مستويات</h2>
                <div className="rts-bands">
                    {(['A1', 'A2', 'B1', 'B2'] as const).map(l => <div className="rts-band" key={l}>
                        <span className="rts-band-name" dir="ltr">{l}</span>
                        <bdi className="rts-band-count" dir="ltr">{LEVEL_INFO[l].words}</bdi>
                        <span className="rts-band-unit">كلمة</span>
                    </div>)}
                </div>
                <p className="rts-intro-body">لو عرفت الكلمات دي كلها، تكون غطيت الكلمات الأساسية في الإنجليزي لحد مستوى <bdi dir="ltr">B2</bdi>.</p>
                <p className="rts-intro-body">الصفحة كلها فيها <bdi dir="ltr">{PAGE_WORDS}</bdi> كلمة: <bdi dir="ltr">{TRACK_WORDS}</bdi> في أيام المستويات، و<bdi dir="ltr">{EXTRA_WORDS}</bdi> كلمة زيادة في آخر كل مستوى، على <bdi dir="ltr">{PAGE_DAYS}</bdi> يوم.</p>
            </div>
            <div className="rts-intro-block">
                <p className="rts-intro-kicker">بعد كده</p>
                <p className="rts-intro-body">قائمة أكسفورد 5000 بتضيف <bdi dir="ltr">2000</bdi> كلمة كمان، وتوصّلك لحد <bdi dir="ltr">C1</bdi>.</p>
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

function LevelPicker({ onPick, audioOff, onAudioToggle, startAtIntro = true, lastDay }: { onPick: (l: Level, startDay?: number) => void; audioOff: boolean; onAudioToggle: () => void; startAtIntro?: boolean; lastDay?: Record<Level, number> }) {
    const [testing, setTesting] = useState(false);
    const [intro, setIntro] = useState(startAtIntro);
    if (intro) return <LevelIntro onNext={() => setIntro(false)} audioOff={audioOff} onAudioToggle={onAudioToggle} />;
    if (testing) return <FileCard lang="ar" dir="rtl">
        <p className="rts-credit" dir="ltr">Made by Ahmed Amr</p>
        <Header title="اختبار المستوى" intro={`${TEST_Q.length} سؤال معنى، من كل المستويات، حوالي 3 دقايق. النتيجة تقترح مستوى وتقدر تغيّرها.`} />
        <Group label="الاختبار" heading="اختار معنى الكلمة">
            <LevelTest onBack={() => setTesting(false)} onDone={(l, mid) => onPick(l, mid ? midDay(l) : 1)} />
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
                        <div className="rts-level-top"><b className="rts-level-name">{l}</b><span className="rts-level-meta">{info.words} كلمة · {info.days} يوم</span></div>
                        <p className="rts-level-desc">{info.desc}</p>
                        {open
                            ? <div className="rts-level-actions">
                                <FileButton variant="primary" compact onClick={() => onPick(l)}>{(lastDay?.[l] ?? 1) > 1 ? `كمّل من يوم ${lastDay?.[l]}` : 'من الأول'}</FileButton>
                                {info.built >= midDay(l) && <FileButton variant="secondary" compact onClick={() => onPick(l, midDay(l))}>من النص (يوم {midDay(l)})</FileButton>}
                            </div>
                            : <p className="rts-level-soon">قريب</p>}
                    </div>;
                })}
            </div>
        </Group>
    </FileCard>;
}

function AppInner({ store }: { store: Store }) {
    const { data, setData, setLevel, saved } = store;
    const level = data.level ?? null;
    const days = level ? (TRACKS[level] ?? []) : [];
    const [audioPref, setAudioPref] = useLocalState<{ off?: boolean }>('rts.v2.audio', {});
    const audioOff = !!audioPref.off;
    // Read during render so the clips that mount with this screen already know the choice.
    setWarmEnabled(!audioOff);
    const toggleAudio = () => setAudioPref({ off: !audioOff });
    const NAV = useMemo(() => buildNav(days), [days]);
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
    const pickNav = (key: string) => { setSel(key); setOxTap(null); setRevMsg(''); edit(d => ({ ...d, sel: key })); };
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
    };
    const goBack = () => { setLeftLevel(true); setLevel(null); };
    if (!level || !days.length) return <LevelPicker onPick={(l, startDay) => setLevel(l, startDay)} startAtIntro={!leftLevel} lastDay={lastDay} audioOff={audioOff} onAudioToggle={toggleAudio} />;

    const active = NAV.find(x => x.key === sel) ?? NAV[0];
    const day = days.find(d => d.n === active.from) ?? days[0];
    const dayWords = day.passages.reduce((s, p) => s + p.targets.length, 0);
    const daySizes = days.map(d => d.passages.reduce((n, p) => n + p.targets.length, 0));
    const dayMin = Math.min(...daySizes), dayMax = Math.max(...daySizes);
    const dayRange = dayMin === dayMax ? String(dayMax) : `${dayMin} لـ ${dayMax}`;
    const isMonth = active.type === 'month';
    const isReview = active.type === 'review';
    const revState = data.review[active.key] ?? { known: [], unknown: [] };
    const revGroups = isReview
        ? days.filter(d => d.n >= active.from && d.n <= active.to).map(d => ({
            n: d.n,
            words: d.passages.flatMap(p => p.targets.map(t => ({ en: t, ar: meaningOf(p, t) }))),
        }))
        : [];
    const revWords = revGroups.flatMap(g => g.words);
    const consolBlock = isReview ? CONSOL.find(c => c.after === active.to && (!c.level || c.level === level)) : undefined;
    const consolQs: Record<string, ConsolQ[]> = {};
    consolBlock?.passages.forEach(cp => { if (cp.qs && cp.qs.length) consolQs[cp.id] = cp.qs; });
    const consolPassages: OxPassage[] = isReview
        ? (consolBlock?.passages ?? []).map(cp => {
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
    const nextLevel = PATH.find(p => p.from > mastered);
    const pathText = nextLevel
        ? `${mastered} كلمة خلصتها. باقي ${nextLevel.from - mastered} على علامة ${nextLevel.level}.`
        : `${mastered} كلمة خلصتها. وصلت آخر علامة.`;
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
            intro={`كل يوم ${dayRange} كلمة في 3 قطع قصيرة. الكلمات اللي عليها خلفية هي كلمات اليوم، واضغط على أي كلمة تشوف معناها بالمصري. عدّاد الخمس استخدامات هو اللي بيثبّت الكلمة.`}
        />

        <div className="rts-levelbar">
            <span className="rts-levelchip">مستوى {level}</span>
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
            <p className="rts-done-hero">خلصت أيام {level} كلها. قبل ما المستوى يتحسب خلص، اختبار على كلمات النص التاني.</p>
            <TestGate key={'half2-' + level} title={'اختبار النص التاني من ' + level} words={half2Pool} count={HALF_QUESTIONS} onPass={() => passTest('half2')} />
        </div>}
        {allDone && tests.half2 && !tests.level && <div className="rts-done-card">
            <p className="rts-done-hero">دور اختبار المستوى كله: {levelPool.length} كلمة من أيام {level} كلها.</p>
            <TestGate key={'level-' + level} title={'اختبار مستوى ' + level} words={levelPool} count={LEVEL_QUESTIONS} onPass={() => passTest('level')} />
        </div>}
        {allDone && tests.half2 && tests.level && !tests.cum && hasCum && <div className="rts-done-card">
            <p className="rts-done-hero">آخر اختبار: تراكمي من {LEVEL_ORDER.slice(0, levelIdx + 1).join(' و ')} مع بعض.</p>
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
            <p className="rts-taken-note">بيتحسب من الأيام اللي علّمتها خلصت، في المستويات الأربعة كلها. الأيام فيها {TRACK_WORDS} كلمة، و{EXTRA_WORDS} كلمة زيادة في قسم الكلمات الإضافية في آخر كل مستوى.</p>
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
            <p className="rts-hint">{days.length} يوم، كل يوم {dayRange} كلمة مختلفة على 3 قطع قصيرة، ومفيش قطعة بتتكرر في يوم تاني. الأيام مرتبة من الأسهل للأصعب، والكلمات اللي عليها خلفية هي كلمات اليوم. وبعد كل 5 أيام في مراجعة: قطع كبيرة من كلمات الخمس أيام + امتحان. ولما نكمل {days.length} يوم هيبقى في مراجعة شاملة وامتحان على المستوى كله.</p>
            <div className="rts-days" role="group" aria-label="أيام القطع">
                {NAV.map(it => {
                    const locked = gate && it.from > half;
                    return <button
                        key={it.key}
                        type="button"
                        disabled={locked}
                        className={['rts-day', it.type === 'review' ? 'is-rev' : '', it.key === active.key ? 'is-on' : '', locked ? 'is-locked' : ''].filter(Boolean).join(' ')}
                        aria-pressed={it.key === active.key}
                        onClick={() => pickNav(it.key)}
                    >{it.label}{it.type === 'day' && doneDays.includes(it.from) ? ' ✓' : ''}</button>;
                })}
            </div>
            {isMonth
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
                    {day.passages.map(p => { const eff = applyKnown(p, knownSet); return <OxCard
                        key={p.id}
                        p={eff.p}
                        p0={p}
                        changed={eff.changed}
                        onKnow={markKnown}
                        inlineAr={level === 'A1'}
                        tapped={oxTap && oxTap.pid === p.id ? oxTap.word : null}
                        onTap={w => setOxTap(w ? { pid: p.id, word: w } : null)}
                        onAdd={(w, a) => addWord(w, a)}
                    />; })}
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

        <Group label="المسار" heading="مسارك في الكلمات">
            <Paragraph>{pathText}</Paragraph>
            <ol className="rts-path">
                {PATH.map(p => {
                    const reached = mastered >= p.from;
                    const current = reached && (!PATH.find(q => q.from > p.from && mastered >= q.from));
                    return <li key={p.level} className={current ? 'rts-node is-current' : reached ? 'rts-node is-reached' : 'rts-node'}>
                        <span className="rts-level-tag" dir="ltr">{p.level}</span>
                        <span className="rts-node-text">{p.from === 0 ? 'البداية' : `${p.from} كلمة خلصتها`}</span>
                        {current && <span className="rts-here">انت هنا</span>}
                    </li>;
                })}
            </ol>
            <Callout title="مهم تعرفه" tone="warning">العلامات دي أرقام حطيتها أنا للتحفيز. مش درجة رسمية ولا اختبار مستوى. مستواك الحقيقي بيتقاس باختبار EF SET.</Callout>
        </Group>

        <AudioToggle off={audioOff} onToggle={toggleAudio} />
        <div className="rts-efset">
            <a className="rts-efset-btn" href="https://www.efset.org/ef-set-50/" target="_blank" rel="noopener noreferrer" aria-label="افتح امتحان EF SET الشامل في تاب جديد"><span>EF SET</span></a>
            <p className="rts-efset-note">امتحان شامل من EF، بيفتح في تاب جديد.</p>
        </div>
        <Closing>{saved.ready ? 'تقدمك بيتحفظ على الجهاز في المتصفح ده لوحده.' : 'استنى ثانية...'}</Closing>
    </FileCard>;
}
