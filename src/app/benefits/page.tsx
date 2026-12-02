import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { Areas, BenefitsHero, Shifts } from '@/components/BenefitsBlocks';
import { GeometricPattern } from '@/components/Pattern';
import { HomeScreen, PhoneFrame } from '@/components/PhoneMockup';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Benefits',
  description:
    'What actually changes once Deenomics is running: no manual entry, spending you can see the day it happens, Zakat ready when the Hawl completes, interest kept out of your wealth, and goals with a real monthly figure attached.',
};

/** The honest contrast: not against a competitor, against how it is now. */
const shifts = [
  {
    before: 'You find out what you spent when the money runs out.',
    after: 'You see it the day it happens, without typing anything in.',
  },
  {
    before: 'Zakat is an estimate made from memory once a year, usually in Ramadan.',
    after: 'A figure with the working shown, ready on the day the Hawl completes.',
  },
  {
    before: 'You know the bank pays you interest. You do not know how much, or where it went.',
    after: 'It is separated and flagged, so it never quietly becomes part of your wealth.',
  },
  {
    before: 'Every purchase feels the same size in hindsight.',
    after: 'Want and need are named at the moment you pay, and the pattern becomes visible.',
  },
  {
    before: 'Hajj, or a first home, is a hope with no number attached to it.',
    after: 'A monthly figure you can actually hold yourself to.',
  },
  {
    before: 'The ruling is in a browser tab and the number is in an app.',
    after: 'Both on the same screen, at the moment the decision is being made.',
  },
];

const areas = [
  {
    k: 'Your time',
    t: 'The admin mostly disappears',
    points: [
      'Bank alerts arrive as drafts — approve or discard in a second',
      'No month-end session assembling a picture from receipts',
      'Voice or a photo for the things no alert covers',
      'Nothing to reconcile, because nothing was missed',
    ],
    i: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l4.2 2.5-1 1.7L11 13V7h2Z',
  },
  {
    k: 'Your money',
    t: 'The leaks stop being invisible',
    points: [
      'Spending grouped so the pattern is obvious, not just the total',
      'Want versus need across a month, not a vague sense of it',
      'A health score that moves when your habits do',
      'Goals converted into the monthly amount they actually require',
    ],
    i: 'M4 20h16v2H4v-2ZM5 11h3v8H5v-8Zm5.5-5h3v13h-3V6ZM16 9h3v10h-3V9Z',
  },
  {
    k: 'Your obligations',
    t: 'Zakat stops being a yearly scramble',
    points: [
      'Nisab of 85g gold, at the live rate or your own',
      'The Hawl started, paused and completed without you watching it',
      '2.5% across every asset, with each figure traceable',
      'Sadaqah logged separately, and interest kept out of the base',
    ],
    i: 'M12 2 3 6v6c0 5 3.8 8.9 9 10 5.2-1.1 9-5 9-10V6l-9-4Z',
  },
  {
    k: 'Your peace of mind',
    t: 'Nothing leaves your phone that did not need to',
    points: [
      'No bank credentials, because there is nothing to log into',
      'Bank alerts read on your phone first — OTPs and personal texts ignored',
      'A PIN-locked vault for holdings you would rather not display',
      'Answers about your own numbers instead of generic advice',
    ],
    i: 'M17 9V7a5 5 0 0 0-10 0v2H5v13h14V9h-2Zm-8-2a3 3 0 0 1 6 0v2H9V7Z',
  },
];

/** What improves, and roughly when — no promises that depend on a stranger. */
const timeline = [
  {
    when: 'Day one',
    t: 'A baseline that took two minutes',
    d: 'A short survey sets your country and currency, your income range and your goals, and switches on SMS capture. From then on there is a number where there used to be a guess.',
  },
  {
    when: 'The first week',
    t: 'The ledger starts filling itself',
    d: 'Alerts begin arriving as drafts. You approve them as they come, and by the end of the week you are looking at a real week rather than a remembered one.',
  },
  {
    when: 'Weeks two and three',
    t: 'The pattern shows up',
    d: 'Enough transactions are tagged for want-versus-need to mean something, categories start telling a story, and the health score has something real to move against.',
  },
  {
    when: 'By the end of the month',
    t: 'A month you did not have to assemble',
    d: 'A complete picture built as it happened, your Zakat position visible against Nisab, and a monthly figure attached to whatever you are saving for.',
  },
];

/** Stated plainly, because a benefits page nobody believes is worth nothing. */
const limits = [
  {
    t: 'It will not give you a ruling',
    d: 'It explains widely held positions and cites sources. Where your situation turns on a real difference between schools, that is a question for a qualified scholar.',
  },
  {
    t: 'It will not log into your bank',
    d: 'That is deliberate, and it is the trade: no credentials to hand over, but anything that never reaches your phone as an alert has to be added by you.',
  },
  {
    t: 'It will not see cash you never mention',
    d: 'Notes handed over in person leave no trace to parse. Voice entry makes it quick, but it still needs you to say so.',
  },
  {
    t: 'It will not make the decision',
    d: 'It can show you that dining out doubled and that the Hawl completes in six weeks. Whether to act on either is still yours.',
  },
  {
    t: 'iOS is not out yet',
    d: 'Android today; iPhone is coming. If that is what you are on, the honest answer is to wait rather than to be sold to.',
  },
];

export default function BenefitsPage() {
  return (
    <>
      <BenefitsHero
        title={
          <>
            What actually <span className="text-gradient-gold">changes</span> once it is running
          </>
        }
        lede="Not a list of features — a list of differences. Everything below is something you should be able to notice within a month, or it has not earned its place on your phone."
      />

      {/* ------------------------------------------------- Before / after */}
      <section className="bn-sec relative overflow-hidden">
        <BnBackdrop />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="bn-head">
            <p className="bn-kicker">The difference</p>
            <h2 className="bn-h">Six things that stop being true</h2>
            <p className="bn-lede">Measured against how most people manage money today — not against another app.</p>
          </div>
          <Shifts items={shifts} />
        </div>
      </section>

      {/* --------------------------------------------------- Four areas */}
      <section className="bn-sec relative overflow-hidden">
        <BnBackdrop pattern />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="bn-head">
            <p className="bn-kicker">Where you feel it</p>
            <h2 className="bn-h">Four things it gives you back</h2>
          </div>
          <Areas items={areas} />
        </div>
      </section>

      {/* ------------------------------------------------- The first month */}
      <section className="bn-sec relative overflow-hidden">
        <BnBackdrop gold />
        <div className="bn-month relative mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <p className="bn-kicker">The first month</p>
            <h2 className="bn-h bn-left">
              It gets useful <span className="text-gradient-gold">before</span> it gets complete
            </h2>
            <p className="bn-lede bn-left">
              You do not have to log a year of history first. The picture builds as your money moves, and it is worth looking
              at from the first week.
            </p>

            <ol className="bn-time">
              {timeline.map((t, i) => (
                <Reveal key={t.when} as="li" delay={i * 90}>
                  <span className="bn-node" aria-hidden="true">
                    <i />
                  </span>
                  <div>
                    <small>{t.when}</small>
                    <h3>{t.t}</h3>
                    <p>{t.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={140} className="bn-phone">
            <span className="bn-ring" aria-hidden="true" />
            <PhoneFrame>
              <HomeScreen />
            </PhoneFrame>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- The limits */}
      <section className="bn-sec relative overflow-hidden">
        <BnBackdrop rules />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="bn-head">
            <p className="bn-kicker">The other side</p>
            <h2 className="bn-h">Five things it will not do for you</h2>
            <p className="bn-lede">
              A page of benefits that nobody believes is worth nothing. These are the real limits, so you can decide with them
              in view.
            </p>
          </div>

          <ul className="bn-limits">
            {limits.map((l, i) => (
              <Reveal key={l.t} as="li" delay={(i % 3) * 70}>
                <span className="bn-x" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </span>
                <div>
                  <h3>{l.t}</h3>
                  <p>{l.d}</p>
                </div>
              </Reveal>
            ))}
            <li className="bn-limits-link">
              <p>If you want the case against the alternatives rather than the list of gains,</p>
              <Link href="/why">
                Read why Deenomics exists
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Judge it on your own month"
        lede="Free to download and free to keep using. Set the baseline, let a week run, and see whether the picture it gives you is one you did not have before."
      />
    </>
  );
}

/** The ground shared by this page's sections: deep green with soft lights,
    plus optional ledger rules, a gold warmth, or the star pattern. */
function BnBackdrop({ pattern, rules, gold }: { pattern?: boolean; rules?: boolean; gold?: boolean }) {
  return (
    <div className={`bn-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="bn-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      {rules ? <span className="bn-bg-rules" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}
