'use client';

import { useEffect, useRef, useState } from 'react';
import { DeepDive, Float, Phone, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * AI coach deep dive. Chat, a live voice call, and a photo question; answers
 * built from the user's own numbers (with the app's jump-to-screen card); a
 * ruling with a Qur'an citation; and the four app languages, using the app's
 * own greeting and suggestion strings (expense-tracker-app/src/i18n). The
 * coach replies in the language chosen in the app. Numbers are samples.
 */

const LANGS = {
  en: { label: 'English', dir: 'ltr', greet: 'How can I help you?', ask: 'How much did I spend this month?' },
  bn: { label: 'বাংলা', dir: 'ltr', greet: 'আমি আপনাকে কীভাবে সাহায্য করতে পারি?', ask: 'এই মাসে আমি কত খরচ করেছি?' },
  ar: { label: 'العربية', dir: 'rtl', greet: 'كيف يمكنني مساعدتك؟', ask: 'كم أنفقت هذا الشهر؟' },
  ur: { label: 'اردو', dir: 'rtl', greet: 'میں آپ کی کس طرح مدد کر سکتا ہوں؟', ask: 'اس مہینے میں نے کتنا خرچ کیا؟' },
} as const;
type Lang = keyof typeof LANGS;

type Msg = { id: number; me?: boolean; text: string; cite?: string; link?: [string, string]; photo?: boolean; typing?: boolean };

const POINTS: Point[] = [
  { t: 'Voice calls, chat, and photo questions', sub: 'Call your coach, then send it a receipt →' },
  { t: 'Answers grounded in your actual income and spending', sub: 'Ask about this month — it reads your numbers →' },
  { t: 'Qur’an and Hadith citations on rulings', sub: 'Ask whether a loan is permissible →' },
  { t: 'Speaks English, বাংলা, العربية and اردو', sub: 'Switch language — it replies in the one you chose →' },
];

const spark = <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z" />;
const chart = <path d="M5 20V10M12 20V4M19 20v-7" />;
const book = (
  <>
    <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" />
    <path d="M4 19V5" />
  </>
);

export function CoachDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [lang, setLang] = useState<Lang>('en');
  const [call, setCall] = useState(false);
  const [secs, setSecs] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, text: LANGS.en.greet }]);
  const [busy, setBusy] = useState(false);
  const [flow, setFlow] = useState(-1);
  const [ctxHl, setCtxHl] = useState(false);
  const [toast, showToast] = useToast();
  const seq = useRef(1);
  const box = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' });
  }, [msgs]);
  useEffect(() => {
    if (!call) return;
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [call]);

  const reply = async (q: string, a: string, extra: Partial<Msg> = {}, me: Partial<Msg> = {}) => {
    if (busy) return;
    setBusy(true);
    setFlow(0);
    const base = seq.current;
    seq.current += 2;
    setMsgs((m) => [...m, { id: base, me: true, text: q, ...me }, { id: base + 1, text: '', typing: true }]);
    await new Promise((r) => setTimeout(r, 800));
    if (!alive.current) return;
    setFlow(1);
    const words = a.split(' ');
    for (let w = 1; w <= words.length && alive.current; w++) {
      const text = words.slice(0, w).join(' ');
      setMsgs((m) => m.map((x) => (x.id === base + 1 ? { ...x, text, typing: false } : x)));
      await new Promise((r) => setTimeout(r, 26));
    }
    if (!alive.current) return;
    setMsgs((m) => m.map((x) => (x.id === base + 1 ? { ...x, ...extra } : x)));
    setFlow(2);
    setBusy(false);
  };

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setCtxHl(next === 1);
    if (next !== 0) setCall(false);
    if (next === 0) {
      setSecs(0);
      setCall(true);
      showToast('Calling your AI coach…');
    }
    if (next === 1)
      reply(
        'How much did I spend this month?',
        'You’ve spent ৳38,420 so far this month against ৳85,000 of income. Food is your biggest category at 31%, up on last month — mostly weekend orders.',
        { link: ['Reports & Analysis', 'Profile → Reports & Analysis'] },
      );
    if (next === 2)
      reply(
        'Is an interest-based car loan okay?',
        'A conventional loan carries riba, which the Qur’an forbids. Look at Islamic financing such as murabaha or ijarah, or save towards the car as a goal. For your exact case, ask a scholar you trust.',
        { cite: 'Al-Quran, 2:275' },
      );
    if (next === 3) {
      const order: Lang[] = ['en', 'bn', 'ar', 'ur'];
      const nl = order[(order.indexOf(lang) + 1) % order.length];
      setLang(nl);
      setMsgs((m) => [...m, { id: seq.current++, text: LANGS[nl].greet }]);
    }
  };

  const endCall = () => {
    setCall(false);
    reply('📷 Receipt photo', 'That receipt from Batighar Books is ৳780. I can add it as an Education expense — tap Accept to save it.', { link: ['Add Transaction', 'Transactions → Add'] }, { photo: true });
  };

  const L = LANGS[lang];
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  const phone = (
    <Phone
      tab="AI"
      title="AI Coach"
      subtitle="Knows your numbers · cites its sources"
      chip={
        <span className="dd-net">
          <i />
          {L.label}
        </span>
      }
      toast={toast}
      overlay={
        <div className={`dd-call ${call ? 'on' : ''}`} aria-hidden={!call}>
          <span className="dd-orb" />
          <b>AI Coach</b>
          <small>
            {mm}:{ss}
          </small>
          <span className="dd-wave light">
            {Array.from({ length: 11 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
            ))}
          </span>
          <div className="dd-call-btns">
            <span>Mute</span>
            <span>Speaker</span>
            <button type="button" onClick={endCall}>
              End &amp; send a photo
            </button>
          </div>
        </div>
      }
    >
      <div ref={box} className="dd-chat" dir={L.dir}>
        {msgs.map((m) => (
          <div key={m.id} className={`dd-msg ${m.me ? 'me' : 'ai'}`}>
            {m.photo ? <span className="dd-photo">🧾 Batighar Books · ৳780</span> : null}
            {m.typing ? (
              <span className="dd-typing">
                <i />
                <i />
                <i />
              </span>
            ) : (
              m.text
            )}
            {m.cite ? <span className="dd-cite">📖 {m.cite}</span> : null}
            {m.link ? (
              <span className="dd-link">
                <b>{m.link[0]}</b>
                <span>{m.link[1]} →</span>
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="dd-asks" dir={L.dir}>
        <button type="button" disabled={busy} onClick={() => reply(L.ask, lang === 'en' ? 'So far this month: ৳38,420. Food leads at 31%.' : '৳38,420 · Food 31%', { link: ['Reports & Analysis', 'Profile → Reports & Analysis'] })}>
          {L.ask}
        </button>
      </div>
      <div className="dd-composer">
        Ask by text or voice…
        <span className="dd-mic" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0014 0M12 18v3" />
          </svg>
        </span>
      </div>
    </Phone>
  );

  return (
    <DeepDive
      id="ai-coach"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="GUIDANCE YOU CAN ASK"
      title={
        <>
          An AI coach that <em>knows your deen</em>
        </>
      }
      lead="The coach sees your real numbers, so the answers are about your money, not generic advice. Ask it out loud on a call, type at midnight, or send a photo of a receipt. Answers come with Qur’an and Hadith citations where a ruling is involved."
      flow={['You ask', 'It reads your numbers', 'Answers with sources']}
      flowStep={flow}
      flowIcons={[spark, chart, book]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="What the coach sees" className={ctxHl ? 'hl' : ''}>
          <dl className="dd-fields">
            <div>
              <dt>Income · Nov</dt>
              <dd>৳85,000</dd>
            </div>
            <div>
              <dt>Spent so far</dt>
              <dd>৳38,420</dd>
            </div>
            <div>
              <dt>Top category</dt>
              <dd>Food · 31%</dd>
            </div>
            <div>
              <dt>Hajj Fund</dt>
              <dd>30% saved</dd>
            </div>
          </dl>
        </Float>
      }
      floatBottom={
        <Float label="Replies in">
          <div className="dd-langs">
            {(Object.keys(LANGS) as Lang[]).map((k) => (
              <span key={k} className={k === lang ? 'on' : ''}>
                {LANGS[k].label}
              </span>
            ))}
          </div>
          <small className="dd-small">the language you choose in the app</small>
        </Float>
      }
    />
  );
}
