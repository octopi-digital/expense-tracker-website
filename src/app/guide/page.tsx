import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { GuideHero, Moments } from '@/components/GuideBlocks';
import { GeometricPattern } from '@/components/Pattern';
import { Reveal } from '@/components/Reveal';
import { Scripture } from '@/components/Scripture';

export const metadata: Metadata = {
  title: 'Daily life with money',
  description:
    'How to earn, spend, record and give in everyday life according to Islamic principles: moderation over extravagance, avoiding riba, want versus need, debt taken seriously, and Zakat and Sadaqah in their place.',
};

/** The daily loop the whole page is organised around. */
const rhythm = [
  {
    n: '01',
    t: 'Begin with intention',
    d: 'Before the earning and the spending there is the niyyah. Money sought to provide for a family, to stay free of debt, or to be able to give, is money sought for a reason — and a reason makes the hard choices easier later in the day.',
  },
  {
    n: '02',
    t: 'Record what moves',
    d: 'Every amount in and out, on the day it happens. Not because bookkeeping is pious in itself, but because you cannot weigh what you cannot see, and memory quietly rewrites the month in your favour.',
  },
  {
    n: '03',
    t: 'Sort want from need',
    d: 'The same purchase can be either, depending on the week. Naming which one it was — at the moment of spending, not at the end of the month — is what turns a list of transactions into a habit you can actually change.',
  },
  {
    n: '04',
    t: 'Give something',
    d: 'Sadaqah does not have to be large or annual. A small amount given regularly and quietly keeps giving as part of the rhythm rather than an event you brace for once a year.',
  },
  {
    n: '05',
    t: 'Reckon before you are reckoned',
    d: 'A short review — weekly is plenty. What came in, where it went, what was doubtful, what to put right. It is a small accounting, taken willingly, against a larger one that is not optional.',
  },
];

/** Everyday moments, the principle that governs them, and the practical step. */
const situations = [
  {
    when: 'Your salary arrives',
    principle: 'Wealth is a trust you are answerable for, not simply yours to consume.',
    step: 'Record the income the day it lands, and decide the giving before the spending — not from what happens to be left.',
  },
  {
    when: 'The bank credits interest',
    principle: 'Riba is not a gain you may benefit from.',
    step: 'Keep it separate from your own wealth and dispose of it in charity without expecting reward for it. This is the position most scholars take; ask yours if your situation is unusual.',
  },
  {
    when: 'You are about to buy something',
    principle: 'Neither extravagant nor withholding — the middle way.',
    step: 'Name it as a want or a need before you pay, not afterwards. Extravagance is rarely one large purchase; it is many small ones nobody weighed.',
  },
  {
    when: 'You need to borrow',
    principle: 'Debt is a serious obligation, and interest-bearing debt compounds the problem.',
    step: 'Write down the amount and the term. Prefer an interest-free loan (qard hasan) or a fixed-price deferred sale over interest-bearing credit, and repay early where you can.',
  },
  {
    when: 'Someone owes you',
    principle: 'Record it, and be gentle with a debtor in difficulty.',
    step: 'Write it down at the time, with the term agreed. Granting more time to someone genuinely unable to pay is encouraged, not weakness.',
  },
  {
    when: 'You are trading or selling',
    principle: 'Honesty in dealing, and no concealment of defects.',
    step: 'Disclose what is wrong with the thing you are selling, keep the terms clear, and keep a record both sides could check.',
  },
  {
    when: 'The income is doubtful',
    principle: 'Income you cannot establish as lawful should not be mixed in with income you can.',
    step: 'Separate it rather than mixing it into your wealth, and seek a ruling from someone qualified before you rely on it.',
  },
  {
    when: 'A lunar year passes above Nisab',
    principle: 'Zakat is an obligation on wealth, not a donation from it.',
    step: 'Total your zakatable assets, subtract immediate liabilities, and pay 2.5% — checked against the working, not estimated.',
  },
];

/** Where interest turns up for people who are not looking for it. */
const ribaHides = [
  'Conventional savings and current accounts that credit interest',
  'Credit card balances carried past the interest-free period',
  'Conventional mortgages, car finance and personal loans',
  'Fixed deposits, bonds and interest-bearing certificates',
  'Late-payment penalties calculated as a percentage over time',
  'Buy-now-pay-later plans that add a financing charge',
];

/** A small icon for each habit, in order. */
const rhythmIcons = [
  'M12 3v3m6.4-.4-2.1 2.1M21 12h-3M6 12H3m4.7-3.3L5.6 6.6M8 18a4 4 0 1 1 8 0M3 21h18',
  'M5 4h11l3 3v13H5V4Zm4 6h7m-7 4h7',
  'M12 4v16M5 8h14M7 8l-3 6a3 3 0 0 0 6 0L7 8Zm10 0-3 6a3 3 0 0 0 6 0l-3-6Z',
  'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  'M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4',
];

export default function GuidePage() {
  return (
    <>
      <GuideHero
        habits={rhythm}
        title={
          <>
            Living day to day with money you will be <span className="text-gradient-gold">asked about</span>
          </>
        }
        lede="Most guidance on Islamic finance is written for scholars or for bankers. This is written for someone deciding, on an ordinary Tuesday, whether to make a purchase, what to do with the interest their bank just paid them, and whether they are giving enough."
      />

      {/* ------------------------------------------------- The foundation */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <GdBackdrop pattern />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Scripture
            arabic="وَٱلَّذِينَ إِذَآ أَنفَقُوا۟ لَمْ يُسْرِفُوا۟ وَلَمْ يَقْتُرُوا۟ وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا"
            translation="And those who, when they spend, are neither extravagant nor niggardly, but hold a medium between those."
            bangla="আর তারা যখন ব্যয় করে, তখন অপব্যয় করে না এবং কৃপণতাও করে না; বরং তারা এ দুয়ের মাঝামাঝি মধ্যপন্থা অবলম্বন করে।"
            reference="Al-Qur’ān 25:67"
            note="The standard is not poverty and it is not abundance. It is a considered middle — which means someone has to be doing the considering, transaction by transaction."
          />
        </div>
      </section>

      {/* ---------------------------------------------------- Daily rhythm */}
      <section className="gd-sec relative overflow-hidden">
        <GdBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="gd-head">
            <p className="gd-kicker">A daily rhythm</p>
            <h2 className="gd-h">Five habits, in the order they happen</h2>
            <p className="gd-lede">
              None of these are difficult. What makes them work is that they are daily, and that each one is small enough to
              survive a bad week.
            </p>
          </div>

          <ol className="gd-path">
            <span className="gd-path-line" aria-hidden="true" />
            {rhythm.map((r, i) => (
              <Reveal key={r.n} as="li" delay={i * 90}>
                <span className="gd-path-node" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={rhythmIcons[i]} />
                  </svg>
                </span>
                <div className="gd-path-card">
                  <small>{r.n}</small>
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <p className="gd-note">
            “Reckon before you are reckoned” is attributed to ʿUmar ibn al-Khaṭṭāb (may Allah be pleased with him), and is
            widely transmitted as a saying rather than a hadith of the Prophet ﷺ.
          </p>
        </div>
      </section>

      {/* ------------------------------------------- Everyday transactions */}
      <section className="gd-sec relative overflow-hidden">
        <GdBackdrop pattern />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="gd-head">
            <p className="gd-kicker">In practice</p>
            <h2 className="gd-h">Eight moments that come up every month</h2>
            <p className="gd-lede">The principle on one side, what it actually asks of you on the other.</p>
          </div>
          <Moments items={situations} />
        </div>
      </section>

      {/* ---------------------------------------------------------- Riba */}
      <section className="gd-sec relative overflow-hidden">
        <GdBackdrop gold />
        <div className="gd-riba relative mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <p className="gd-kicker">The one to watch</p>
            <h2 className="gd-h gd-left">
              Riba is rarely something you <span className="text-gradient-gold">sign up for</span>
            </h2>
            <p className="gd-lede gd-left">
              Very few people set out to deal in interest. It arrives attached to ordinary products, in amounts small enough to
              ignore, which is exactly why it needs looking for.
            </p>
            <div className="gd-riba-note">
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5m0 3h.01" />
                </svg>
              </span>
              <p>
                Interest already received is generally not treated as yours to enjoy: the common position is to give it away
                without seeking reward for the giving, keeping it out of your own wealth and out of your Zakat base. Where you
                stand on a specific product — a mortgage in a country with no Islamic alternative, say — is a question for a
                qualified scholar, not for an app.
              </p>
            </div>
          </div>

          <div className="gd-hides">
            <p className="gd-hides-h">Where it commonly turns up</p>
            <ul>
              {ribaHides.map((item, i) => (
                <Reveal key={item} as="li" delay={i * 60}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Riba scripture */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <GdBackdrop pattern />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Scripture
            arabic="وَأَحَلَّ ٱللَّهُ ٱلْبَيْعَ وَحَرَّمَ ٱلرِّبَوٰا۟"
            translation="Allah has permitted trade and has forbidden interest."
            bangla="আল্লাহ ব্যবসাকে হালাল করেছেন এবং সুদকে হারাম করেছেন।"
            reference="Al-Qur’ān 2:275"
          />
        </div>
      </section>

      {/* ------------------------------------------------- Zakat & Sadaqah */}
      <section className="gd-sec relative overflow-hidden">
        <GdBackdrop />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="gd-head">
            <p className="gd-kicker">Giving</p>
            <h2 className="gd-h">One is owed, the other is offered</h2>
            <p className="gd-lede">
              They are often spoken of together and they are not the same thing. Confusing them is how people end up believing
              they have discharged an obligation with a donation.
            </p>
          </div>

          <div className="gd-give">
            <Reveal className="gd-give-card is-zakat">
              <span className="gd-give-tag">Obligatory · owed</span>
              <h3>Zakāh</h3>
              <p>
                Due on qualifying wealth that has stayed above the Nisab threshold for a full lunar year. The common rate on
                monetary wealth is 2.5%. It is calculated, not estimated, and it is a right the recipients hold over your wealth
                rather than a kindness from you.
              </p>
              <ul>
                <li>Assessed on assets, less immediate liabilities</li>
                <li>Nisab is 85g of gold (some scholars use 612.36g of silver)</li>
                <li>The year (Hawl) restarts if you fall below Nisab</li>
              </ul>
              <span className="gd-give-big" aria-hidden="true">
                2.5%
              </span>
            </Reveal>
            <span className="gd-vs" aria-hidden="true">
              vs
            </span>
            <Reveal delay={100} className="gd-give-card is-sadaqah">
              <span className="gd-give-tag">Voluntary · offered</span>
              <h3>Ṣadaqah</h3>
              <p>
                Given freely, in any amount, at any time, and not restricted to money. It does not reduce what you owe in Zakat,
                and it is at its most useful as a habit — small, regular and unannounced — rather than as an annual gesture.
              </p>
              <ul>
                <li>No threshold and no fixed rate</li>
                <li>Can be time, help or goods, not only cash</li>
                <li>Best kept quiet and consistent</li>
              </ul>
              <span className="gd-give-big" aria-hidden="true">
                ∞
              </span>
            </Reveal>
          </div>

          <p className="gd-note">
            Deenomics tracks both separately — <Link href="/zakat">see how the Zakat engine works</Link>.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ Disclaimer */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <GdBackdrop pattern />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="gd-fatwa">
              <span className="gd-fatwa-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6.5C10.3 5.2 7.9 4.5 4.5 4.5v13c3.4 0 5.8.7 7.5 2 1.7-1.3 4.1-2 7.5-2v-13c-3.4 0-5.8.7-7.5 2Zm0 0v13" />
                </svg>
              </span>
              <div>
                <h2>This is general education, not a fatwa</h2>
                <p>
                  Everything on this page describes mainstream, widely held positions in simple terms. Schools of jurisprudence
                  differ on real details — what counts as zakatable, how certain contracts are treated, what to do where no
                  Islamic alternative exists — and your circumstances may turn on exactly those details. Deenomics does not issue
                  rulings. For a decision that binds you, ask a qualified scholar.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="The guide travels with the numbers"
        lede="All of this sits inside the app, next to the transaction you are looking at — so the ruling and the figure are never in two different places."
      />
    </>
  );
}

/** The ground shared by this page's sections. */
function GdBackdrop({ pattern, gold }: { pattern?: boolean; gold?: boolean }) {
  return (
    <div className={`gd-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="gd-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}
