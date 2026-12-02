'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';
import { PhoneFrame } from '@/components/PhoneMockup';
import { ShotPhone } from '@/components/ShotPhone';
import { StoreBadges } from '@/components/StoreBadges';
import { site } from '@/lib/site';

/**
 * Interactive parts of /download.
 *
 *  - DownloadHero: the pitch, the store badges and a phone running the real
 *    app by itself (tap it to take over).
 *  - DeviceCheck: "Will it run on my phone?" — pick your phone's system and
 *    get a straight answer from the real requirements.
 *  - PermissionExplorer: the four permissions as a list; pick one to read
 *    exactly why it is asked for.
 */

/* ------------------------------------------------------------------ hero */

export function DownloadHero({ title, lede }: { title: ReactNode; lede: string }) {
  return (
    <section className="dh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="dh-aura" aria-hidden="true" />
      <div className="dh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="dh-copy">
          <p className="dh-kicker">
            <i aria-hidden="true" />
            Download
          </p>
          <h1 className="dh-title">{title}</h1>
          <p className="dh-lede">{lede}</p>
          <StoreBadges className="dh-badges" />
          <ul className="dh-chips">
            <li>Free to download</li>
            <li>No card</li>
            <li>No bank credentials</li>
          </ul>
        </div>

        <div className="dh-stage">
          <span className="dh-halo" aria-hidden="true" />
          <div className="dh-phone">
            <PhoneFrame>
              <ShotPhone screen="home" tour={['home', 'transactions', 'zakat', 'coach']} />
            </PhoneFrame>
          </div>
          <p className="dh-hint">Real screens from the app. Tap to explore.</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- will it run */

const options: { id: string; label: string; ok: boolean | null; note: string }[] = [
  ...[15, 14, 13, 12, 11, 10, 9, 8].map((v) => ({ id: `a${v}`, label: `Android ${v}`, ok: true, note: '' })),
  { id: 'a7', label: 'Android 7', ok: true, note: '' },
  { id: 'a6', label: 'Android 6 or older', ok: false, note: '' },
  { id: 'ios', label: 'iPhone', ok: null, note: '' },
];

export function DeviceCheck({ specs }: { specs: { k: string; v: string }[] }) {
  const [pick, setPick] = useState<string | null>(null);
  const chosen = options.find((o) => o.id === pick);

  return (
    <div className="dc">
      <div className="dc-q">
        <p className="dc-h">Will it run on my phone?</p>
        <p className="dc-sub">Choose what your phone runs.</p>
        <div className="dc-opts" role="radiogroup" aria-label="Your phone">
          {options.map((o) => (
            <button key={o.id} type="button" role="radio" aria-checked={pick === o.id} onClick={() => setPick(o.id)} className={pick === o.id ? 'is-on' : undefined}>
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`dc-a${chosen ? (chosen.ok === true ? ' is-yes' : chosen.ok === false ? ' is-no' : ' is-soon') : ''}`} aria-live="polite" key={pick ?? 'none'}>
        {!chosen ? (
          <p className="dc-idle">Your answer appears here.</p>
        ) : chosen.ok === true ? (
          <>
            <span className="dc-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12.5 9.5 18 20 6.5" />
              </svg>
            </span>
            <b>Yes. {chosen.label} runs Deenomics.</b>
            <p>It needs Android 7.0 (Nougat) or newer, and it is free to download.</p>
          </>
        ) : chosen.ok === false ? (
          <>
            <span className="dc-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
            <b>Not on this version.</b>
            <p>Deenomics needs Android 7.0 (Nougat) or newer. If you can update your phone, you will be able to install it.</p>
          </>
        ) : (
          <>
            <span className="dc-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <b>iPhone is coming soon.</b>
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a> and we will tell you the moment it lands.
            </p>
          </>
        )}
      </div>

      <dl className="dc-specs">
        {specs.map((s) => (
          <div key={s.k}>
            <dt>{s.k}</dt>
            <dd>{s.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ----------------------------------------------------------- permissions */

const permIcons: Record<string, ReactNode> = {
  'Notification access': <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" />,
  'SMS read access': <path d="M4 5h16v11H8l-4 4V5Zm4 5h8" />,
  Microphone: <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3" />,
  'Camera & photos': <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm8 9a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />,
};

export function PermissionExplorer({ items }: { items: { t: string; d: string }[] }) {
  const [on, setOn] = useState(0);
  const p = items[on];
  return (
    <div className="dp">
      <div className="dp-list" role="tablist" aria-label="Permissions">
        {items.map((x, i) => (
          <button key={x.t} type="button" role="tab" id={`dp-t${i}`} aria-selected={i === on} aria-controls="dp-panel" onClick={() => setOn(i)} className={i === on ? 'is-on' : undefined}>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {permIcons[x.t]}
              </svg>
            </span>
            <b>{x.t}</b>
            <i aria-hidden="true">0{i + 1}</i>
          </button>
        ))}
      </div>
      <div id="dp-panel" role="tabpanel" aria-labelledby={`dp-t${on}`} className="dp-panel" key={on}>
        <span className="dp-big" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            {permIcons[p.t]}
          </svg>
        </span>
        <div className="dp-badges">
          <span>Optional</span>
          <span>Asked when needed</span>
        </div>
        <h3>{p.t}</h3>
        <p>{p.d}</p>
        <div className="dp-dots" aria-hidden="true">
          {items.map((x, i) => (
            <i key={x.t} className={i === on ? 'on' : undefined} style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}
