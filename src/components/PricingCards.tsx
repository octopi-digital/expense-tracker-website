'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import {
  billing,
  taka,
  yearlySavingsPct,
  type BillingCycle,
  type PlanFacts,
  type SubscriptionPlan,
} from '@/lib/site';

/**
 * The plan cards, and a plan finder beside them.
 *
 *  - A sliding billing switch; changing it rolls each price digit to its new
 *    value and draws a line through what twelve monthly payments would cost.
 *  - Free is a quiet glass card; Premium is deep emerald with a gold rim.
 *    A soft light follows the pointer across whichever card it is over.
 *  - The finder (when the plan limits are passed in): say how many AI
 *    messages and goals you need, and whether you want export and advanced
 *    analytics. It works out which plan covers that from the real limits,
 *    says why, and marks that card "Fits you".
 *
 * <PricingBackdrop /> is the section background used behind them.
 */

const cycles: BillingCycle[] = ['monthly', 'yearly'];
const DIGITS = '0123456789'.split('');
const AI_MAX = 60;
const GOALS_MAX = 12;

/** The section's background: deep green, soft lights, a fine column grid and
    faint concentric arcs behind the cards. Place it first in a `relative
    overflow-hidden` section. */
export function PricingBackdrop() {
  return (
    <div className="pz-bg" aria-hidden="true">
      <i className="g1" />
      <i className="g2" />
      <span className="pz-cols" />
      <svg className="pz-arcs" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax meet">
        {[460, 380, 300, 220].map((r) => (
          <path key={r} d={`M${500 - r} 500A${r} ${r} 0 0 1 ${500 + r} 500`} />
        ))}
      </svg>
    </div>
  );
}

/** A price whose digits roll to new values. Keys count from the right, so the
    units digit stays the units digit when the number grows. */
function RollingPrice({ value }: { value: string }) {
  const chars = value.split('');
  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="pz-roll" aria-hidden="true">
        {chars.map((ch, i) => {
          const pos = chars.length - i;
          if (!/\d/.test(ch)) {
            return (
              <span key={`c${pos}${ch}`} className="pz-ch">
                {ch}
              </span>
            );
          }
          return (
            <span key={`d${pos}`} className="pz-dg" style={{ '--d': Number(ch), '--p': pos } as CSSProperties}>
              <span>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="pz-switch">
      <span>{label}</span>
      <i aria-hidden="true" />
    </button>
  );
}

/** A light that follows the pointer over a card. */
const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

/** `plans` come from the page (built from live or fallback plan numbers — see lib/plans.ts). */
export function PricingCards({
  plans,
  facts,
  showToggle = true,
}: {
  plans: SubscriptionPlan[];
  /** The plan limits; when given, the plan finder is shown. */
  facts?: PlanFacts;
  showToggle?: boolean;
}) {
  const bestSaving = Math.max(0, ...plans.map((p) => yearlySavingsPct(p.amounts) ?? 0));
  const [cycle, setCycle] = useState<BillingCycle>('yearly');
  const rootRef = useRef<HTMLDivElement>(null);

  // ---- the finder
  const [ai, setAi] = useState(4);
  const [goals, setGoals] = useState(2);
  const [wantExport, setWantExport] = useState(false);
  const [wantAnalytics, setWantAnalytics] = useState(false);
  const free = facts?.limits.free;
  const reasons: string[] = [];
  if (facts && free) {
    if (free.aiMessagesPerMonth !== null && ai > free.aiMessagesPerMonth)
      reasons.push(`more than ${free.aiMessagesPerMonth} AI messages a month`);
    if (free.maxGoals !== null && goals > free.maxGoals) reasons.push(`more than ${free.maxGoals} goals`);
    if (wantExport && !facts.gates.free.export) reasons.push('data export');
    if (wantAnalytics && !facts.gates.free.advancedAnalytics) reasons.push('advanced analytics');
  }
  const pick = facts ? (reasons.length ? 'premium' : 'free') : null;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      root.classList.add('is-in');
      return;
    }
    root.classList.add('is-armed');
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          root.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`pz${facts ? ' has-finder' : ''}`}>
      {showToggle ? (
        <div className="pz-cycle-row">
          <div role="radiogroup" aria-label="Billing period" className="pz-cycle" data-cycle={cycle}>
            <span className="pz-thumb" aria-hidden="true" />
            {cycles.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={c === cycle} onClick={() => setCycle(c)}>
                {billing.cycles[c].label}
                {c === 'yearly' && bestSaving > 0 ? <small>−{bestSaving}%</small> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="pz-grid">
        {plans.map((plan, i) => {
          const amount = plan.amounts[cycle];
          const isFree = amount === 0;
          const saving = yearlySavingsPct(plan.amounts);
          const twelve = plan.amounts.monthly * 12;
          const isPick = pick === plan.id;
          return (
            <article
              key={plan.id}
              onPointerMove={spot}
              className={`pz-card ${plan.featured ? 'is-premium' : 'is-free'}${isPick ? ' is-pick' : ''}`}
              style={{ '--i': i } as CSSProperties}
            >
              <span className="pz-spot" aria-hidden="true" />
              {isPick ? <span className="pz-fit">Fits you</span> : plan.featured ? <span className="pz-tab">{plan.badge ?? 'Everything unlocked'}</span> : null}

              <header className="pz-head">
                <span className="pz-ico" aria-hidden="true">
                  {plan.featured ? (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 8.5 7.5 12 12 5l4.5 7L21 8.5 19 18H5L3 8.5Z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20v-8m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 0C12 8.7 9.3 6 6 6c0 3.3 2.7 6 6 6Z" />
                    </svg>
                  )}
                </span>
                <span>
                  <h3>{plan.name}</h3>
                  <p>{plan.summary}</p>
                </span>
              </header>

              <div className="pz-price">
                <span className="pz-amount">{isFree ? taka(0) : <RollingPrice value={taka(amount)} />}</span>
                <span className="pz-per" key={isFree ? 'f' : cycle}>
                  {isFree ? 'forever' : cycle === 'yearly' ? '/ year' : '/ month'}
                </span>
              </div>
              <p className="pz-note">
                {isFree ? (
                  'Everything you need to start.'
                ) : cycle === 'yearly' ? (
                  <>
                    {saving ? <s className="pz-was">{taka(twelve)}</s> : null}
                    <span>About {taka(Math.round(amount / 12))} a month</span>
                  </>
                ) : saving ? (
                  <button type="button" className="pz-hint" onClick={() => setCycle('yearly')}>
                    Switch to yearly and save {saving}%
                  </button>
                ) : null}
              </p>

              <Link href="/download" className="pz-cta">
                {plan.cta}
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h13m-5-6 6 6-6 6" />
                  </svg>
                </span>
              </Link>

              <ul className="pz-list">
                {plan.features.map((f, j) => (
                  <li key={f} style={{ '--j': j } as CSSProperties} className={/^(Unlimited|Everything)/.test(f) ? 'is-key' : undefined}>
                    <Tick />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}

        {facts ? (
          <aside className="pz-finder" aria-labelledby="pz-finder-h" style={{ '--i': plans.length } as CSSProperties}>
            <p className="pz-finder-k">Not sure?</p>
            <h3 id="pz-finder-h">Find your plan</h3>

            <label className="pz-range">
              <span>
                AI coach messages a month
                <b>{ai >= AI_MAX ? `${AI_MAX}+` : ai}</b>
              </span>
              <input
                type="range"
                min={0}
                max={AI_MAX}
                value={ai}
                onChange={(e) => setAi(Number(e.target.value))}
                style={{ '--v': `${(ai / AI_MAX) * 100}%` } as CSSProperties}
              />
            </label>
            <label className="pz-range">
              <span>
                Financial goals
                <b>{goals >= GOALS_MAX ? `${GOALS_MAX}+` : goals}</b>
              </span>
              <input
                type="range"
                min={1}
                max={GOALS_MAX}
                value={goals}
                onChange={(e) => setGoals(Number(e.target.value))}
                style={{ '--v': `${((goals - 1) / (GOALS_MAX - 1)) * 100}%` } as CSSProperties}
              />
            </label>
            <Toggle label="Export my data" on={wantExport} onChange={setWantExport} />
            <Toggle label="Advanced analytics and reports" on={wantAnalytics} onChange={setWantAnalytics} />

            <div className={`pz-result${pick === 'premium' ? ' is-premium' : ''}`} aria-live="polite">
              <small>Your fit</small>
              <b key={pick}>{pick === 'premium' ? 'Premium' : 'Free covers you'}</b>
              <span>
                {pick === 'premium'
                  ? `Free doesn’t include ${reasons.length > 1 ? `${reasons.slice(0, -1).join(', ')} and ${reasons[reasons.length - 1]}` : reasons[0]}. Premium does.`
                  : 'Everything you described is included in Free. Upgrade any time.'}
              </span>
            </div>
          </aside>
        ) : null}
      </div>

      <p className="pz-fine">
        Prices shown in {billing.currency}. Pay in the app by card, bKash or Nagad through our secure payment partner,
        and cancel any time from Profile → Subscription.
      </p>
    </div>
  );
}
