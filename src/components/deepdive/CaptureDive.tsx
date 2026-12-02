'use client';

import { useState } from 'react';
import { DeepDive, Float, FlowIcons, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * Automatic capture. The phone runs the real Transaction and Add Transaction screens;
 * an example bank alert drops in on the first point and opens the expense form.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Bank SMS and payment notifications read on your phone first', sub: 'A sample alert arrives — tap it to open the entry →' },
  { t: 'A review inbox — nothing is recorded without your approval', sub: 'See recorded entries on the Transaction screen →' },
  { t: 'Manual, voice, and photo entry whenever you prefer', sub: 'Switch Income / Expense, mark Want or Need →' },
  { t: 'Works offline and syncs when you reconnect', sub: 'Your history, as the app lists it →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['transactions', 'transactions', 'add-income', 'transactions'];
const TOUR: ScreenId[] = ['transactions', 'add-income', 'add-expense'];


export function CaptureDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [screen, setScreen] = useState<ScreenId>(TOUR[0]);
  const [nonce, setNonce] = useState(0);

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setScreen(next < 0 ? TOUR[0] : VIEWS[next]);
    setNonce((n) => n + 1);
  };

  const alert =
    mode === 0 ? (
      <button type="button" key={nonce} className="sp-alert" onClick={() => setScreen('add-expense')}>
        <span aria-hidden="true">✉</span>
        <span>
          <b>Bank alert · example</b>
          <small>$24.00 debited at a grocery store. Tap to record it.</small>
        </span>
      </button>
    ) : null;

  const phone = (
    <div className="dd-phone">
      <div className="dd-screen dd-shot">
        <span className="dd-island2" aria-hidden="true" />
        <ShotPhone screen={screen} nonce={nonce} tour={mode < 0 ? TOUR : undefined} banner={alert} />
      </div>
    </div>
  );

  return (
    <DeepDive
      id="capture"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="ZERO DATA ENTRY"
      title={
        <>
          Your transactions <em>log themselves</em>
        </>
      }
      lead="Every bank alert and wallet notification that lands on your phone is turned into a draft transaction — amount, merchant, category, account. It waits in your SMS Inbox until you accept it, so your records stay accurate without you ever opening a spreadsheet."
      flow={['Alert arrives', 'Draft in SMS Inbox', 'You accept']}
      flowStep={Math.min(mode, 2)}
      flowIcons={[FlowIcons.bell, FlowIcons.doc, FlowIcons.check]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Latest income">
          <b className="dd-big">+$480</b>
          <small className="dd-small">Freelance · Nov 18</small>
        </Float>
      }
      floatBottom={
        <Float label="Also recorded">
          <b className="dd-big">+$120</b>
          <small className="dd-small">Investment · Nov 5</small>
        </Float>
      }
    />
  );
}
