'use client';

import { useState } from 'react';
import { DeepDive, Float, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * Zakat and Sadaqah. The phone runs the real Zakat & Sadaqah, Secret Vault and
 * Add Sadaqah screens.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Nisab of 85g gold, at the live rate or your own', sub: 'This year’s obligation, from your own wealth →' },
  { t: 'Hawl cycle starts, resets, and completes automatically', sub: 'Paid and remaining, tracked through the year →' },
  { t: 'Cash, bank, gold, silver, investments, business stock', sub: 'The assets and liabilities behind the figure →' },
  { t: 'Sadaqah log and income purification, kept private', sub: 'Log a payment, then tap Save →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['zakat', 'zakat', 'vault', 'sadaqah'];
const TOUR: ScreenId[] = ['zakat', 'sadaqah'];

const moon = (
  <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
);
const loop = (
  <>
    <path d="M21 12a9 9 0 11-3-6.7L21 8" />
    <path d="M21 3v5h-5" />
  </>
);
const coin = (
  <>
    <circle cx="12" cy="12" r="8" />
    <path d="M9.5 9.5l5 5M14.5 9.5h.01M9.5 14.5h.01" />
  </>
);

export function ZakatDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [screen, setScreen] = useState<ScreenId>(TOUR[0]);
  const [nonce, setNonce] = useState(0);

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setScreen(next < 0 ? TOUR[0] : VIEWS[next]);
    setNonce((n) => n + 1);
  };

  const phone = (
    <div className="dd-phone">
      <div className="dd-screen dd-shot">
        <span className="dd-island2" aria-hidden="true" />
        <ShotPhone screen={screen} nonce={nonce} tour={mode < 0 ? TOUR : undefined} />
      </div>
    </div>
  );

  return (
    <DeepDive
      id="zakat"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="FARD, HANDLED"
      title={
        <>
          Zakat and Sadaqah, <em>calculated correctly</em>
        </>
      }
      lead="Deenomics watches your zakatable wealth against a gold Nisab of 85g, starts the Hawl the moment you cross it, resets it if you fall below, and tells you the exact amount due and the day it falls. Sadaqah, purification of interest received, and your payment history live in the same PIN-locked vault."
      flow={['Above Nisab', 'Hawl completes', '2.5% due']}
      flowStep={Math.min(mode, 2)}
      flowIcons={[coin, moon, loop]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Zakat obligation">
          <b className="dd-big">$736</b>
          <small className="dd-small">on $29,450 zakatable wealth</small>
        </Float>
      }
      floatBottom={
        <Float label="Paid so far">
          <b className="dd-big">$400</b>
          <small className="dd-small">$336 remaining · 54%</small>
        </Float>
      }
    />
  );
}
