'use client';

import { useState, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';
import { taka, yearlySavingsPct, type SubscriptionPlan } from '@/lib/site';

/**
 * The /pricing hero. Left: the pitch, two jumps (to the plans and to the
 * comparison) and three short facts. Right: the two plans as a stack of
 * price tickets with perforated stubs. Hovering fans them apart; clicking
 * (or the tabs above them) brings the other ticket to the front.
 */

function Ticket({ plan, front, onPick }: { plan: SubscriptionPlan; front: boolean; onPick: () => void }) {
  const isFree = plan.amounts.monthly === 0;
  const saving = yearlySavingsPct(plan.amounts);
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={front}
      aria-label={`${plan.name} plan`}
      className={`ph-ticket ${plan.featured ? 'is-premium' : 'is-free'}${front ? ' is-front' : ''}`}
    >
      <span className="ph-t-top">
        <span className="ph-t-name">{plan.name}</span>
        <span className="ph-t-tag">{isFree ? 'Forever' : saving ? `Save ${saving}% yearly` : 'Premium'}</span>
      </span>
      <span className="ph-t-price">
        <b>{taka(plan.amounts.monthly)}</b>
        <small>{isFree ? 'no card needed to start' : '/ month'}</small>
      </span>
      {!isFree ? <span className="ph-t-alt">or {taka(plan.amounts.yearly)} a year</span> : <span className="ph-t-alt">&nbsp;</span>}
      <span className="ph-t-cut" aria-hidden="true" />
      <span className="ph-t-list">
        {plan.features.slice(0, 4).map((f) => (
          <span key={f}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12.5 9.5 18 20 6.5" />
            </svg>
            {f}
          </span>
        ))}
      </span>
      <span className="ph-t-foot" aria-hidden="true">
        <i />
        <span>DEENOMICS · {plan.name.toUpperCase()}</span>
      </span>
    </button>
  );
}

export function PricingHero({ plans, title, lede }: { plans: SubscriptionPlan[]; title: ReactNode; lede: ReactNode }) {
  const [front, setFront] = useState<'premium' | 'free'>('premium');
  const free = plans.find((p) => p.id === 'free');
  const premium = plans.find((p) => p.id === 'premium');

  return (
    <section className="ph relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="ph-aura" aria-hidden="true" />

      <div className="ph-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="ph-copy">
          <p className="ph-kicker">
            <i aria-hidden="true" />
            Pricing
          </p>
          <h1 className="ph-title">{title}</h1>
          <p className="ph-lede">{lede}</p>
          <div className="ph-actions">
            <a href="#plans" className="ph-primary">
              See the plans
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v13m-6-6 6 6 6-6" />
                </svg>
              </span>
            </a>
            <a href="#compare" className="ph-secondary">
              Compare every feature
            </a>
          </div>
          <ul className="ph-facts">
            <li>
              <b>{taka(0)}</b>
              <span>to track and calculate Zakat</span>
            </li>
            <li>
              <b>Card · bKash · Nagad</b>
              <span>paid in BDT, in the app</span>
            </li>
            <li>
              <b>No auto-charge</b>
              <span>cancel any time</span>
            </li>
          </ul>
        </div>

        {free && premium ? (
          <div className="ph-stage">
            <div className="ph-tabs" role="group" aria-label="Show plan">
              {(['free', 'premium'] as const).map((id) => (
                <button key={id} type="button" aria-pressed={front === id} onClick={() => setFront(id)} className={front === id ? 'is-on' : undefined}>
                  {id === 'free' ? free.name : premium.name}
                </button>
              ))}
            </div>
            <div className={`ph-stack is-${front}`}>
              <Ticket plan={free} front={front === 'free'} onPick={() => setFront('free')} />
              <Ticket plan={premium} front={front === 'premium'} onPick={() => setFront('premium')} />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
