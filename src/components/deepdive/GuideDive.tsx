'use client';

import { useState } from 'react';
import { DeepDive, Float, Phone, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * Islamic Guide deep dive. All lesson text is the app's own
 * (expense-tracker-app/src/i18n/resources/en/profile.json). The app loads its
 * daily verse and hadith from the server, so the two shown here are fixed,
 * well-established ones: Al-Quran 2:275 and Sahih Muslim 2588.
 */

const TOPICS = [
  { k: 'halal', t: 'Halal Earnings', s: 'Earn in a lawful and blessed way', icon: '🌿' },
  { k: 'riba', t: 'Riba (Interest)', s: 'Why Riba is forbidden in Islam?', icon: '⚖️' },
  { k: 'zakat', t: 'Zakat & Sadaqah', s: 'Purify your wealth, help others', icon: '🤲' },
  { k: 'planning', t: 'Financial Planning', s: 'Plan your money the Islamic way', icon: '🧭' },
  { k: 'ethics', t: 'Islamic Ethics', s: 'Principles for ethical finance', icon: '🤝' },
  { k: 'hadith', t: 'Hadith Wisdom', s: 'Hadith Wisdom from the Prophet (saw)', icon: '📜' },
  { k: 'verse', t: 'Daily Verse', s: 'Quranic guidance for your day', icon: '📖' },
  { k: 'rules', t: 'Financial Rules', s: 'Simple rules for financial success', icon: '📏' },
] as const;
type TopicKey = (typeof TOPICS)[number]['k'];

const RIBA = {
  overview: 'Riba is any unjust, predetermined increase taken on a loan or in the exchange of goods, without any real trade, effort, or shared risk behind it.',
  effects: ['Widens the gap between rich and poor', 'Creates economic instability', 'Burdens borrowers with unpayable debt', 'Removes barakah (blessing) from wealth'],
  types: [
    ['Riba al-Nasiah', 'Interest charged on borrowed money over time, as in loans and credit.'],
    ['Riba al-Fadl', 'Unequal exchange of the same commodity, such as gold for gold.'],
    ['Compound Interest', 'Interest calculated on both principal and accumulated interest.'],
    ['Bank & Deposit Interest', 'Interest earned on savings accounts and fixed deposits.'],
    ['Credit Card Interest', 'Extra charges added to an unpaid credit card balance.'],
    ['Interest-Based Loans', 'Borrowing money with an obligation to repay more than received.'],
  ],
  checklist: [
    'I avoid interest-based loans and credit cards.',
    'I do not invest in interest-bearing savings or bonds.',
    'I choose Islamic/Shariah-compliant banking where available.',
    'I do not charge extra when lending money to others.',
    'I pay off debts on time to avoid added charges.',
    'I seek halal alternatives like Murabaha, Ijarah or Musharakah.',
  ],
  qa: [
    ['Is a mortgage or home loan always Riba?', 'A conventional interest-bearing mortgage is Riba; Islamic home financing such as Murabaha or Ijarah offers Shariah-compliant alternatives.'],
    ['Can I keep money in a conventional bank account?', 'A basic non-interest current account is generally permissible. Any interest earned should be donated to charity without expecting reward.'],
  ],
};
const CHARITY = [
  ['Zakat al-Mal', 'Obligatory 2.5% on savings, gold, silver and business assets above Nisab.'],
  ['Zakat al-Fitr', 'Obligatory charity given per person before Eid prayer.'],
  ['Sadaqah', 'Voluntary charity given at any time, in any amount.'],
  ['Sadaqah Jariyah', 'Ongoing charity whose benefit continues, like a well or school.'],
  ['Waqf (Endowment)', 'A donated asset held so its benefit continues indefinitely.'],
  ['Khairat', 'General voluntary good deeds and giving to the community.'],
];
const PLANNING =
  'Islamic financial planning means budgeting, saving, investing and giving in ways that stay free of Riba, waste and injustice, so your wealth brings Barakah in this life and the next.';
const ETHICS =
  'Islamic ethics in finance means dealing with honesty, fairness and transparency in every transaction - protecting the rights of buyers, sellers, workers and partners alike.';

const POINTS: Point[] = [
  { t: 'Halal earnings, riba, and the financial rules of Islam', sub: 'Open the Riba lesson — try its checklist →' },
  { t: 'Zakat and Sadaqah explained end to end', sub: 'See the six kinds of giving →' },
  { t: 'Islamic ethics and financial planning', sub: 'Read how each topic opens in the app →' },
  { t: 'Daily verse and hadith wisdom', sub: 'Today’s reminders, on the guide’s front page →' },
];

const RIBA_TABS = ['Overview', 'Types', 'Checklist', 'Q&A'] as const;

const grid = <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />;
const book = (
  <>
    <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" />
    <path d="M4 19V5" />
  </>
);
const tick = (
  <>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8 12l3 3 5-6" />
  </>
);

export function GuideDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [topic, setTopic] = useState<TopicKey | null>(null);
  const [tab, setTab] = useState<(typeof RIBA_TABS)[number]>('Overview');
  const [checked, setChecked] = useState<boolean[]>(RIBA.checklist.map((_, i) => i < 2));
  const [toast, showToast] = useToast();

  const done = checked.filter(Boolean).length;
  const flow = topic === 'riba' && tab === 'Checklist' ? 2 : topic ? 1 : mode === 3 ? 0 : -1;

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    if (next === 0) {
      setTopic('riba');
      setTab('Checklist');
    } else if (next === 1) setTopic('zakat');
    else if (next === 2) setTopic(topic === 'planning' ? 'ethics' : 'planning');
    else setTopic(null);
  };

  const open = (k: TopicKey) => {
    if (k === 'riba' || k === 'zakat' || k === 'planning' || k === 'ethics') {
      setTopic(k);
      setTab('Overview');
    } else showToast(`${TOPICS.find((t) => t.k === k)!.t} opens with its own Overview, Checklist and Q&A`);
  };

  const t = TOPICS.find((x) => x.k === topic);

  const phone = (
    <Phone
      tab="Profile"
      title={t ? t.t : 'Islamic Guide'}
      subtitle={t ? t.s : 'Learn. Understand. Grow with Barakah.'}
      chip={
        t ? (
          <button type="button" className="dd-net" onClick={() => setTopic(null)}>
            ← Guides
          </button>
        ) : undefined
      }
      toast={toast}
    >
      {!t ? (
        <>
          {mode === 3 ? (
            <>
              <div className="dd-verse">
                <p className="dd-lbl">Today’s verse</p>
                <p className="mt-1.5 text-[0.95rem] font-bold leading-snug">“Allah has permitted trade and forbidden riba.”</p>
                <p className="dd-mini mt-1 font-bold !text-[#1f8a47]">Al-Quran, 2:275</p>
              </div>
              <div className="dd-verse alt">
                <p className="dd-lbl">Hadith wisdom</p>
                <p className="mt-1.5 text-[0.95rem] font-bold leading-snug">“Charity does not decrease wealth.”</p>
                <p className="dd-mini mt-1 font-bold !text-[#1f8a47]">Sahih Muslim 2588</p>
              </div>
            </>
          ) : null}
          <div className="dd-topics">
            {TOPICS.map((x) => (
              <button key={x.k} type="button" className="dd-topic" onClick={() => open(x.k)}>
                <span>{x.icon}</span>
                <b>{x.t}</b>
                <small>{x.s}</small>
              </button>
            ))}
          </div>
        </>
      ) : null}

      {topic === 'riba' ? (
        <>
          <div className="dd-seg2 wide" role="tablist" aria-label="Riba lesson">
            {RIBA_TABS.map((x) => (
              <button key={x} type="button" role="tab" aria-selected={tab === x} className={tab === x ? 'on' : ''} onClick={() => setTab(x)}>
                {x}
              </button>
            ))}
          </div>
          <div className="dd-card">
            {tab === 'Overview' ? (
              <>
                <p className="dd-lbl">What is Riba?</p>
                <p className="dd-text">{RIBA.overview}</p>
                <p className="dd-lbl mt-3">Effects of Riba</p>
                <ul className="dd-list">
                  {RIBA.effects.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {tab === 'Types' ? (
              <ul className="dd-list rich">
                {RIBA.types.map(([a, b]) => (
                  <li key={a}>
                    <b>{a}</b>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {tab === 'Checklist' ? (
              <>
                <p className="dd-lbl">Avoiding Riba Checklist</p>
                {RIBA.checklist.map((c, i) => (
                  <label key={c} className="dd-check">
                    <input
                      type="checkbox"
                      checked={checked[i]}
                      onChange={() => {
                        const nextVal = !checked[i];
                        setChecked((cs) => cs.map((v, j) => (j === i ? nextVal : v)));
                        if (nextVal && done + 1 === RIBA.checklist.length) showToast('Stay Riba-free! 🌿');
                      }}
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </>
            ) : null}
            {tab === 'Q&A'
              ? RIBA.qa.map(([q, a]) => (
                  <div key={q} className="mb-3">
                    <b className="text-[0.82rem]">{q}</b>
                    <p className="dd-text">{a}</p>
                  </div>
                ))
              : null}
          </div>
        </>
      ) : null}

      {topic === 'zakat' ? (
        <div className="dd-card hl">
          <p className="dd-lbl">Types of Charity</p>
          <ul className="dd-list rich">
            {CHARITY.map(([a, b]) => (
              <li key={a}>
                <b>{a}</b>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {topic === 'planning' || topic === 'ethics' ? (
        <div className="dd-card hl">
          <p className="dd-lbl">{topic === 'planning' ? 'What is Islamic Financial Planning?' : 'What is Islamic Business Ethics?'}</p>
          <p className="dd-text">{topic === 'planning' ? PLANNING : ETHICS}</p>
          <p className="dd-mini mt-3">In the app: Overview · Principles · Checklist · Q&amp;A</p>
          <button type="button" className="dd-primary mt-3" onClick={() => setTopic(topic === 'planning' ? 'ethics' : 'planning')}>
            Next: {topic === 'planning' ? 'Islamic Ethics' : 'Financial Planning'}
          </button>
        </div>
      ) : null}
    </Phone>
  );

  return (
    <DeepDive
      id="guide"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="KNOWLEDGE, IN CONTEXT"
      title={
        <>
          The Islamic finance guide, <em>built in</em>
        </>
      }
      lead="A reference library written for people managing real money: what makes an earning halal, how riba shows up in ordinary products, the rules that govern wealth in Islam, and how to plan without falling into them. A daily verse and hadith sit alongside."
      flow={['Pick a topic', 'Read the lesson', 'Live it — checklist']}
      flowStep={flow}
      flowIcons={[grid, book, tick]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Avoiding Riba checklist">
          <span key={done} className="dd-count">
            {done}
            <small className="dd-small inline"> / {RIBA.checklist.length}</small>
          </span>
          <div className="dd-bar dark">
            <i style={{ width: `${(done / RIBA.checklist.length) * 100}%` }} />
          </div>
          <small className="dd-small">{done === RIBA.checklist.length ? 'Stay Riba-free!' : 'Choose halal alternatives'}</small>
        </Float>
      }
      floatBottom={
        <Float label="Today’s verse">
          <p className="dd-quote">“Allah has permitted trade and forbidden riba.”</p>
          <small className="dd-small dd-gold">Al-Quran, 2:275</small>
        </Float>
      }
    />
  );
}
