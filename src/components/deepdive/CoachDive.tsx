'use client';

import { useState } from 'react';
import { DeepDive, Float, type DiveProps, type Point } from '@/components/deepdive/Shell';
import { ShotPhone } from '@/components/ShotPhone';
import type { ScreenId } from '@/lib/appScreens';

/**
 * AI coach. The phone runs the real chat and voice-call screens; the chat’s
 * suggestions and the call button work.
 * Every figure shown comes from those screenshots.
 */

const POINTS: Point[] = [
  { t: 'Voice calls, chat, and photo questions', sub: 'Tap the green button to start a call →' },
  { t: 'Answers grounded in your actual income and spending', sub: 'The coach picks up where your numbers left off →' },
  { t: 'Qur’an and Hadith citations on rulings', sub: 'Tap a suggested reply to follow it →' },
  { t: 'Speaks English, বাংলা, العربية and اردو', sub: 'The app speaks your language →' },
];

/** The screen each point opens. */
const VIEWS: ScreenId[] = ['call', 'coach', 'coach', 'coach'];
const TOUR: ScreenId[] = ['coach', 'call'];

const spark = <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z" />;
const chart = <path d="M5 20V10M12 20V4M19 20v-7" />;
const book = (
  <>
    <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" />
    <path d="M4 19V5" />
  </>
);

export function CoachDive({ accent, dark, pane, cta }: DiveProps) {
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
      id="ai-coach"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="GUIDANCE YOU CAN ASK"
      title={
        <>
          An AI coach that <em>knows your deen</em>
        </>
      }
      lead="The coach sees your real numbers, so the answers are about your money, not generic advice. Ask it out loud on a call, type at midnight, or send a photo of a receipt. Answers come with Qur’an and Hadith citations where a ruling is involved."
      flow={['You ask', 'It reads your numbers', 'Answers with sources']}
      flowStep={Math.min(mode, 2)}
      flowIcons={[spark, chart, book]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="It knows your numbers">
          <b className="dd-big">$43,450</b>
          <small className="dd-small">Net worth</small>
        </Float>
      }
      floatBottom={
        <Float label="Financial health">
          <b className="dd-big">60</b>
          <small className="dd-small">Stable · out of 100</small>
        </Float>
      }
    />
  );
}
