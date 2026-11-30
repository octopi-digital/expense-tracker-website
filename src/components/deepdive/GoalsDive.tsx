'use client';

import { useState } from 'react';
import { bdt, DeepDive, Float, Phone, Sheet, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * Goals deep dive. The app's own goal types (7 wealth, 6 savings), separate
 * Wealth and Savings tabs, a suggested monthly target worked out from the
 * target date, and Add Money with a note on each contribution. Amounts are
 * samples.
 */

const WEALTH_TYPES = ['Become a Millionaire', 'Become a Billionaire', 'Buy House', 'Retirement Fund', 'Education Fund', 'Hajj Fund', 'Custom Savings'];
const SAVINGS_TYPES = ['Emergency Savings', 'Hajj Savings', 'Marriage Savings', 'Car Fund', "Children's Education", 'Custom Savings'];

type Goal = { id: string; name: string; icon: string; kind: 'wealth' | 'savings'; target: number; saved: number; years: number; contribs: { amt: number; note: string; when: string }[] };
const START: Goal[] = [
  { id: 'hajj', name: 'Hajj Fund', icon: '🕋', kind: 'wealth', target: 700000, saved: 210000, years: 3, contribs: [{ amt: 15000, note: 'Monthly savings', when: '1 Nov' }] },
  { id: 'house', name: 'Buy House', icon: '🏠', kind: 'wealth', target: 6000000, saved: 450000, years: 12, contribs: [{ amt: 40000, note: 'Bonus', when: '12 Oct' }] },
  { id: 'emergency', name: 'Emergency Savings', icon: '🛟', kind: 'savings', target: 300000, saved: 180000, years: 1, contribs: [{ amt: 10000, note: 'Monthly savings', when: '1 Nov' }] },
  { id: 'marriage', name: 'Marriage Savings', icon: '💍', kind: 'savings', target: 500000, saved: 120000, years: 2, contribs: [{ amt: 8000, note: 'Monthly savings', when: '1 Nov' }] },
];

const POINTS: Point[] = [
  { t: 'Hajj fund, marriage, home, car, education, retirement', sub: 'Browse every goal type in the sheet that just opened →' },
  { t: 'Monthly contribution worked out from your target date', sub: 'Move the target date — the monthly target follows →' },
  { t: 'Add money in a couple of taps, with a note on each contribution', sub: 'Add a contribution and watch the progress move →' },
  { t: 'Separate wealth and savings goals, or your own custom one', sub: 'Switch between Wealth and Savings goals →' },
];

const target = <path d="M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 11a1 1 0 101 1M21 3l-9 9" />;
const cal = (
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>
);
const plus = <path d="M12 5v14M5 12h14" />;

export function GoalsDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [goals, setGoals] = useState(START);
  const [kind, setKind] = useState<'wealth' | 'savings'>('wealth');
  const [sel, setSel] = useState('hajj');
  const [sheet, setSheet] = useState<'types' | 'add' | null>(null);
  const [flow, setFlow] = useState(-1);
  const [toast, showToast] = useToast();

  const g = goals.find((x) => x.id === sel)!;
  const monthly = Math.max(0, Math.round((g.target - g.saved) / (g.years * 12)));
  const pct = Math.min(1, g.saved / g.target);
  const year = new Date().getFullYear() + g.years;
  const list = goals.filter((x) => x.kind === kind);

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setSheet(next === 0 ? 'types' : next === 2 ? 'add' : null);
    if (next === 0) setFlow(0);
    if (next === 1) setFlow(1);
    if (next === 3) {
      const k = kind === 'wealth' ? 'savings' : 'wealth';
      setKind(k);
      setSel(goals.find((x) => x.kind === k)!.id);
    }
  };

  const addMoney = (amt: number) => {
    setGoals((gs) => gs.map((x) => (x.id === sel ? { ...x, saved: Math.min(x.target, x.saved + amt), contribs: [{ amt, note: 'Monthly savings', when: 'Today' }, ...x.contribs] } : x)));
    setSheet(null);
    setFlow(2);
    showToast(`Success! 🎉 ${bdt(amt)} added to “${g.name}”.`);
  };

  const R = 34;
  const C = 2 * Math.PI * R;

  const phone = (
    <Phone
      tab="Goals"
      title={kind === 'wealth' ? 'Wealth Goals' : 'Savings Goals'}
      subtitle={`${list.length} goals · ${bdt(list.reduce((s, x) => s + x.saved, 0))} saved`}
      toast={toast}
      overlay={
        <>
          <Sheet open={sheet === 'types'} onClose={() => setSheet(null)} title="Choose Goal Type" sub="Long-term wealth goals, or savings for nearer needs.">
            <p className="dd-lbl mt-3">Wealth goals</p>
            <div className="dd-typelist">
              {WEALTH_TYPES.map((t) => (
                <span key={`w-${t}`}>{t}</span>
              ))}
            </div>
            <p className="dd-lbl mt-3">Savings goals</p>
            <div className="dd-typelist">
              {SAVINGS_TYPES.map((t) => (
                <span key={`s-${t}`}>{t}</span>
              ))}
            </div>
          </Sheet>
          <Sheet open={sheet === 'add'} onClose={() => setSheet(null)} title="Add Money to Goal" sub={`${g.icon} ${g.name} · note: Monthly savings`}>
            <div className="dd-modes">
              {[5000, 15000, 25000].map((a) => (
                <button key={a} type="button" className="dd-mode" onClick={() => addMoney(a)}>
                  <span>＋</span>
                  {bdt(a)}
                </button>
              ))}
            </div>
          </Sheet>
        </>
      }
    >
      <div className="dd-seg2 wide" role="group" aria-label="Goal kind">
        {(['wealth', 'savings'] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={kind === k ? 'on' : ''}
            onClick={() => {
              setKind(k);
              setSel(goals.find((x) => x.kind === k)!.id);
            }}
          >
            {k === 'wealth' ? 'Wealth Goals' : 'Savings Goals'}
          </button>
        ))}
      </div>

      <div className="dd-goals">
        {list.map((x) => (
          <button key={x.id} type="button" className={`dd-goal ${x.id === sel ? 'on' : ''}`} onClick={() => setSel(x.id)}>
            <span className="text-lg">{x.icon}</span>
            <span className="min-w-0 flex-1 text-left">
              <b className="block truncate">{x.name}</b>
              <span className="dd-bar thin">
                <i style={{ width: `${(x.saved / x.target) * 100}%` }} />
              </span>
            </span>
            <small>{Math.round((x.saved / x.target) * 100)}%</small>
          </button>
        ))}
      </div>

      <div className={`dd-card ${mode === 1 || mode === 2 ? 'hl' : ''}`}>
        <div className="flex items-center gap-4">
          <svg width="84" height="84" className="-rotate-90 shrink-0" aria-hidden="true">
            <circle cx="42" cy="42" r={R} stroke="#e3e9e4" strokeWidth="8" fill="none" />
            <circle cx="42" cy="42" r={R} stroke="#1f8a47" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} className="dd-ring" />
          </svg>
          <div>
            <p className="dd-lbl">Current amount</p>
            <p className="dd-big sm">{bdt(g.saved)}</p>
            <p className="dd-mini">of {bdt(g.target)} target · {Math.round(pct * 100)}%</p>
          </div>
        </div>
        <label className="mt-3 block">
          <span className="dd-row dd-mini">
            <span>Target date</span>
            <b>
              {g.years} year{g.years > 1 ? 's' : ''} · {year}
            </b>
          </span>
          <input
            type="range"
            className="dd-range"
            min={1}
            max={15}
            value={g.years}
            style={{ '--v': `${((g.years - 1) / 14) * 100}%` } as React.CSSProperties}
            onChange={(e) => {
              const v = Number(e.target.value);
              setGoals((gs) => gs.map((x) => (x.id === sel ? { ...x, years: v } : x)));
              setFlow(1);
            }}
          />
        </label>
        <div className="dd-row mt-2">
          <span className="dd-mini">Monthly Target (suggested)</span>
          <b className="text-[#1f8a47]">{bdt(monthly)}</b>
        </div>
        <button type="button" className="dd-primary mt-3" onClick={() => setSheet('add')}>
          Add Money
        </button>
      </div>
    </Phone>
  );

  return (
    <DeepDive
      id="goals"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="NIYYAH TO NUMBERS"
      title={
        <>
          Goals <em>worth saving for</em>
        </>
      }
      lead="Pick a goal type, set the amount and the deadline, and Deenomics works backwards to the monthly contribution. Progress updates as money moves, so you always know how far you have left to go."
      flow={['Choose a goal', 'Set target & date', 'Add money']}
      flowStep={flow}
      flowIcons={[target, cal, plus]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Monthly target">
          <span key={monthly} className="dd-count">
            {bdt(monthly)}
          </span>
          <small className="dd-small">
            to reach {g.name} by {year}
          </small>
        </Float>
      }
      floatBottom={
        <Float label="Recent contributions">
          <div className="dd-contribs">
            {g.contribs.slice(0, 3).map((c, i) => (
              <div key={`${c.when}-${i}`} className={i === 0 ? 'dd-flash' : ''}>
                <span>{c.note}</span>
                <b>+{bdt(c.amt)}</b>
              </div>
            ))}
          </div>
        </Float>
      }
    />
  );
}
