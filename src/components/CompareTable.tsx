'use client';

import Link from 'next/link';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { taka, type ComparisonRow, type SubscriptionPlan } from '@/lib/site';

/**
 * "Compare every feature" on /pricing: the plan comparison as a grouped
 * table. Each plan column is headed by its price and a button, the Premium
 * column runs as one gold lane from top to bottom, and hovering a row lights
 * it across both plans. A switch hides the rows the two plans share, leaving
 * only what Premium adds.
 */

const EM_DASH = '—';

const groups: { title: string; labels: string[] }[] = [
  {
    title: 'Everyday essentials',
    labels: ['Expense & income tracking', 'Automatic transaction capture', 'Zakat & Sadaqah', 'Multi-currency support'],
  },
  { title: 'AI coach & goals', labels: ['AI messages', 'Financial goals'] },
  { title: 'Insight & your data', labels: ['Advanced analytics', 'Enhanced insights', 'Custom reports', 'Export data'] },
  { title: 'Experience', labels: ['Ad-free experience', 'Priority support', 'Early access to new features'] },
];

function Cell({ value, gold }: { value: string; gold?: boolean }) {
  if (value === EM_DASH) {
    return (
      <span className="cp-no" aria-label="Not included">
        <i />
      </span>
    );
  }
  if (value === 'Included') {
    return (
      <span className={`cp-yes${gold ? ' is-gold' : ''}`} aria-label="Included">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
    );
  }
  return <span className={`cp-val${gold ? ' is-gold' : ''}`}>{value}</span>;
}

export function CompareTable({
  rows,
  plans,
  children,
}: {
  rows: ComparisonRow[];
  plans: SubscriptionPlan[];
  /** A note shown under the table. */
  children?: ReactNode;
}) {
  const [diffOnly, setDiffOnly] = useState(false);
  const premium = plans.find((p) => p.id === 'premium');

  // Group the rows; anything not listed above falls into a last group.
  const listed = new Set(groups.flatMap((g) => g.labels));
  const rest = rows.filter((r) => !listed.has(r.label));
  const grouped = [
    ...groups.map((g) => ({ title: g.title, rows: g.labels.map((l) => rows.find((r) => r.label === l)).filter(Boolean) as ComparisonRow[] })),
    ...(rest.length ? [{ title: 'More', rows: rest }] : []),
  ].filter((g) => g.rows.length);
  const differs = (r: ComparisonRow) => r.free !== r.premium;
  const diffCount = rows.filter(differs).length;

  return (
    <section id="compare" className="cp scroll-mt-20" aria-labelledby="cp-h">
      <div className="cp-bg" aria-hidden="true">
        <i className="g1" />
        <i className="g2" />
        <span className="cp-rules" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="cp-top">
          <p className="cp-kicker">Side by side</p>
          <h2 id="cp-h" className="cp-h">
            Compare every feature
          </h2>
          <p className="cp-lede">Everything that matters is in Free. Premium adds {diffCount} things on top.</p>
          <button type="button" role="switch" aria-checked={diffOnly} onClick={() => setDiffOnly((v) => !v)} className="cp-switch">
            <i aria-hidden="true" />
            Show only differences
          </button>
        </div>

        <div className="cp-wrap">
          <div className="cp-table" role="table" aria-label="Plan comparison">
            {/* the gold lane behind the Premium column */}
            <span className="cp-lane" aria-hidden="true" />

            <div className="cp-row cp-headrow" role="row">
              <div className="cp-c cp-feat" role="columnheader">
                <span className="cp-th">Features</span>
              </div>
              <div className="cp-c" role="columnheader">
                <div className="cp-plan">
                  <b>Free</b>
                  <span>{taka(0)} forever</span>
                  <Link href="/download" className="cp-btn">
                    Download
                  </Link>
                </div>
              </div>
              <div className="cp-c" role="columnheader">
                <div className="cp-plan is-gold">
                  <b>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3 8.5 7.5 12 12 5l4.5 7L21 8.5 19 18H5L3 8.5Z" />
                    </svg>
                    Premium
                  </b>
                  <span>{premium ? `${taka(premium.amounts.monthly)} / month` : ''}</span>
                  <Link href="/download" className="cp-btn is-gold">
                    Go Premium
                  </Link>
                </div>
              </div>
            </div>

            {grouped.map((g) => {
              const visible = g.rows.filter((r) => !diffOnly || differs(r));
              return (
                <div key={g.title} className={`cp-group${visible.length ? '' : ' is-empty'}`} role="rowgroup">
                  <div className="cp-row cp-grouprow" role="row">
                    <div className="cp-c cp-feat" role="cell">
                      <span className="cp-gt">{g.title}</span>
                    </div>
                    <div className="cp-c" role="cell" />
                    <div className="cp-c" role="cell" />
                  </div>
                  {g.rows.map((r, i) => {
                    const hidden = diffOnly && !differs(r);
                    return (
                      <div
                        key={r.label}
                        role="row"
                        aria-hidden={hidden || undefined}
                        className={`cp-row cp-line${hidden ? ' is-hidden' : ''}${differs(r) ? ' is-diff' : ''}`}
                        style={{ '--i': i } as CSSProperties}
                      >
                        <div className="cp-c cp-feat" role="rowheader">
                          <span>{r.label}</span>
                        </div>
                        <div className="cp-c" role="cell">
                          <Cell value={r.free} />
                        </div>
                        <div className="cp-c" role="cell">
                          <Cell value={r.premium} gold />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
        {children ? <div className="cp-note">{children}</div> : null}
      </div>
    </section>
  );
}
