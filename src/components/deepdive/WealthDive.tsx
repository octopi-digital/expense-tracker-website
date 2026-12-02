'use client';

import { useState } from 'react';
import { DeepDive, Float, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * Wealth. The phone runs the real Secret Vault, Home, Add Expense and Privacy screens.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Assets and liabilities in one net-worth view', sub: 'Open the vault with any four digits →' },
  { t: 'Financial health score across four pillars', sub: 'Your score on the Home screen — tap it for the report →' },
  { t: 'Want vs need tagging on every expense', sub: 'Tap Want or Need on an expense →' },
  { t: 'Export your data as JSON or PDF (Premium)', sub: 'Tap “Export my data” →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['vault-pin', 'home', 'add-expense', 'privacy'];
const TOUR: ScreenId[] = ['vault', 'analysis', 'home'];

const scale = <path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 006 0zM17 7l-3 7a3 3 0 006 0z" />;
const up = <path d="M4 17l6-6 4 4 6-7M14 8h6v6" />;
const gauge = (
  <>
    <path d="M4 15a8 8 0 0116 0" />
    <path d="M12 15l4-5" />
  </>
);

export function WealthDive({ accent, dark, pane, cta }: DiveProps) {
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
      id="wealth"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="THE FULL PICTURE"
      title={
        <>
          Assets, liabilities, and <em>a health score</em>
        </>
      }
      lead="Log property, vehicles, investments, gold, and business holdings on one side; loans, credit, and dues on the other. The financial health score rolls four pillars — income stability, savings performance, spending discipline, and debt management — into a single reading, from Risk Zone through to Growing, and shows what moved each one."
      flow={['Log assets & debts', 'See your net worth', 'Score explains why']}
      flowStep={Math.min(mode, 2)}
      flowIcons={[scale, up, gauge]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Total assets">
          <b className="dd-big">$51,050</b>
          <small className="dd-small">less $7,600 liabilities</small>
        </Float>
      }
      floatBottom={
        <Float label="Net worth">
          <b className="dd-big">$43,450</b>
          <small className="dd-small">as the app shows it</small>
        </Float>
      }
    />
  );
}
