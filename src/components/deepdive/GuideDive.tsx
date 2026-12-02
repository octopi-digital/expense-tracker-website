'use client';

import { useState } from 'react';
import { DeepDive, Float, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * The Islamic guide. The phone runs the real guide list, Riba lesson, Daily Verse
 * and Hadith screens.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Halal earnings, riba, and the financial rules of Islam', sub: 'The Riba lesson, as the app teaches it →' },
  { t: 'Zakat and Sadaqah explained end to end', sub: 'Open a topic from the guide list →' },
  { t: 'Islamic ethics and financial planning', sub: 'Every topic, one tap away →' },
  { t: 'Daily verse and hadith wisdom', sub: 'Today’s verse; go back for Hadith wisdom →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['riba', 'guide', 'guide', 'verse'];
const TOUR: ScreenId[] = ['guide', 'riba', 'verse', 'hadith'];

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
      flowStep={Math.min(mode, 2)}
      flowIcons={[grid, book, tick]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Learn">
          <b className="dd-big">Riba</b>
          <small className="dd-small">Why it is forbidden</small>
        </Float>
      }
      floatBottom={
        <Float label="Daily">
          <b className="dd-big">Verse</b>
          <small className="dd-small">and Hadith wisdom</small>
        </Float>
      }
    />
  );
}
