'use client';

import { useState } from 'react';
import { DeepDive, Float, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * Goals. The phone runs the real Savings Goals, Wealth Goals and Create Goal screens.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Hajj fund, marriage, home, car, education, retirement', sub: 'Start a goal and tap Create →' },
  { t: 'Monthly contribution worked out from your target date', sub: 'Target amount, date and a progress preview →' },
  { t: 'Add money in a couple of taps, with a note on each contribution', sub: 'Every goal with its progress →' },
  { t: 'Separate wealth and savings goals, or your own custom one', sub: 'Switch between Wealth and Savings goals →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['goal-create', 'goal-create', 'goals-savings', 'goals-wealth'];
const TOUR: ScreenId[] = ['goals-savings', 'goal-create', 'goals-wealth'];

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
      flowStep={Math.min(mode, 2)}
      flowIcons={[target, cal, plus]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Saving goals">
          <b className="dd-big">$25,950</b>
          <small className="dd-small">saved across 3 goals</small>
        </Float>
      }
      floatBottom={
        <Float label="Emergency fund">
          <b className="dd-big">64%</b>
          <small className="dd-small">$9,600 of $15,000</small>
        </Float>
      }
    />
  );
}
