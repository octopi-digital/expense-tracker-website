'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  keypad,
  SCREEN_H,
  SCREEN_W,
  screens,
  screenSrc,
  TABBAR_H,
  tabSpots,
  type Rect,
  type ScreenId,
  type Spot,
} from '@/lib/appScreens';

/**
 * The app, running inside a phone frame: real screenshots that behave like
 * the app. Tap targets pulse and navigate; screens slide in; tall screens
 * scroll (and drift by themselves until touched); the vault keypad fills its
 * PIN dots; the call button counts a call; Want/Need, Save and Export react.
 *
 * Fill the parent's width; the height follows the real screen's shape.
 */

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const place = ([x, y, w, h]: Rect, height: number): CSSProperties => ({
  left: pct(x, SCREEN_W),
  top: pct(y, height),
  width: pct(w, SCREEN_W),
  height: pct(h, height),
});

type Nav = { id: ScreenId; dir: 'push' | 'back' | 'fade'; from: ScreenId | null; n: number };

export function ShotPhone({
  screen = 'home',
  nonce = 0,
  tour,
  onScreen,
  autoScroll = true,
  banner,
  interactive = true,
}: {
  /** The screen to show; changing it navigates there. */
  screen?: ScreenId;
  /** Bump to go to `screen` again after the visitor has tapped away from it. */
  nonce?: number;
  /** Screens to walk through by itself until the visitor touches the phone. */
  tour?: ScreenId[];
  onScreen?: (id: ScreenId) => void;
  autoScroll?: boolean;
  /** An overlay along the top of the screen, e.g. an arriving bank alert. */
  banner?: ReactNode;
  interactive?: boolean;
}) {
  const [nav, setNav] = useState<Nav>({ id: screen, dir: 'fade', from: null, n: 0 });
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pin, setPin] = useState(0);
  const [choice, setChoice] = useState<'want' | 'need' | null>(null);
  const [calling, setCalling] = useState(false);
  const [secs, setSecs] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [tap, setTap] = useState<{ x: number; y: number; k: number } | null>(null);
  const history = useRef<ScreenId[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef(0);
  const report = useRef(onScreen);
  report.current = onScreen;

  const go = useCallback((to: ScreenId, dir: Nav['dir']) => {
    setNav((p) => (p.id === to ? p : { id: to, dir, from: p.id, n: p.n + 1 }));
    setPin(0);
    setChoice(null);
    setCalling(false);
    setToast(null);
    report.current?.(to);
  }, []);

  // Follow the controlling prop.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    history.current = [];
    go(screen, 'fade');
  }, [screen, nonce, go]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // The guided tour.
  useEffect(() => {
    if (!tour || tour.length < 2 || touched || !visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => {
      const i = tour.indexOf(nav.id);
      go(tour[(i + 1) % tour.length], 'push');
    }, 4200);
    return () => window.clearTimeout(id);
  }, [tour, touched, visible, nav.id, go]);

  const meta = screens[nav.id];

  // Each screen starts at the top; tall ones drift until touched.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
  }, [nav.n]);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !autoScroll || touched || !visible) return;
    if (meta.height <= SCREEN_H && meta.tabs !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const max = el.scrollHeight - el.clientHeight;
      // rest, glide down, rest, glide back
      const s = ((t - start) / 1000) % 14;
      const ease = (v: number) => v * v * (3 - 2 * v);
      const f = s < 2 ? 0 : s < 6.5 ? ease((s - 2) / 4.5) : s < 8.5 ? 1 : s < 13 ? 1 - ease((s - 8.5) / 4.5) : 0;
      el.scrollTop = max * f;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [nav.n, autoScroll, touched, visible, meta.height, meta.tabs]);

  // The call timer.
  useEffect(() => {
    if (!calling) return;
    setSecs(0);
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [calling]);

  const say = (msg: string, then?: () => void) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
      then?.();
    }, 1600);
  };

  const ripple = (e: React.MouseEvent) => {
    const r = rootRef.current?.getBoundingClientRect();
    if (!r || (!e.clientX && !e.clientY)) return;
    setTap((p) => ({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, k: (p?.k ?? 0) + 1 }));
  };

  const press = (spot: Spot, e: React.MouseEvent) => {
    setTouched(true);
    ripple(e);
    if (spot.to === 'back') {
      const prev = history.current.pop();
      go(prev ?? (nav.id === 'riba' || nav.id === 'hadith' || nav.id === 'verse' ? 'guide' : 'home'), 'back');
      return;
    }
    if (spot.to) {
      history.current.push(nav.id);
      go(spot.to, spot.to === 'home' || spot.quiet ? 'fade' : 'push');
      return;
    }
    if (spot.act === 'want' || spot.act === 'need') setChoice(spot.act);
    if (spot.act === 'call') setCalling((c) => !c);
    if (spot.act === 'export') say('Export started — your data is on its way');
    if (spot.act === 'saved') say('Payment saved', () => go('zakat', 'back'));
    if (spot.act === 'goal') say('Goal created', () => go('goals-savings', 'back'));
  };

  const pressKey = (k: string, e: React.MouseEvent) => {
    setTouched(true);
    ripple(e);
    if (k === 'del') {
      setPin((p) => Math.max(0, p - 1));
      return;
    }
    setPin((p) => {
      const n = Math.min(4, p + 1);
      if (n === 4 && p !== 4) {
        window.setTimeout(() => {
          history.current.push('home');
          go('vault', 'push');
        }, 420);
      }
      return n;
    });
  };

  const spotButton = (s: Spot, height: number, key: string) => (
    <button
      key={key}
      type="button"
      className={`sp-spot${s.quiet ? ' is-quiet' : ''}`}
      style={place(s.rect, height)}
      aria-label={s.label}
      title={s.label}
      tabIndex={interactive ? 0 : -1}
      onClick={(e) => press(s, e)}
    >
      {!s.quiet && !touched ? <i aria-hidden="true" /> : null}
    </button>
  );

  const content = (id: ScreenId, live: boolean) => {
    const m = screens[id];
    const homeTabs = m.tabs === 'home';
    const total = Math.max(SCREEN_H, m.height + (homeTabs ? TABBAR_H : 0));
    return (
      <>
        <div
          ref={live ? scrollRef : undefined}
          className={`sp-scroll${total > SCREEN_H ? ' is-tall' : ''}`}
          onWheel={() => setTouched(true)}
          onTouchStart={() => setTouched(true)}
        >
          <div className="sp-canvas" style={{ aspectRatio: `${SCREEN_W} / ${total}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized app screenshot */}
            <img src={screenSrc(id)} alt={`Deenomics app: ${m.title}`} width={720} height={Math.round((m.height * 720) / SCREEN_W)} draggable={false} loading="lazy" />
            {live && interactive ? m.spots.map((s, i) => spotButton(s, total, `s${i}`)) : null}

            {live && id === 'vault-pin' && interactive ? (
              <>
                {keypad.dots.map((x, i) => (
                  <span key={x} className={`sp-pin${i < pin ? ' on' : ''}`} style={place([x - 9, keypad.dotY - 9, 18, 18], total)} aria-hidden="true" />
                ))}
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0'].map((k, i) => (
                  <button
                    key={k}
                    type="button"
                    className="sp-key"
                    aria-label={k === 'del' ? 'Delete' : `Digit ${k}`}
                    style={place([keypad.cols[i % 3], keypad.rows[Math.floor(i / 3)], keypad.keyW, keypad.keyH], total)}
                    onClick={(e) => pressKey(k, e)}
                  />
                ))}
                {!touched ? <span className="sp-hint" style={{ top: pct(826, total) }}>Tap any four digits</span> : null}
              </>
            ) : null}

            {live && id === 'add-expense' && choice ? (
              <span className={`sp-choice ${choice}`} style={place(choice === 'want' ? [40, 723, 185, 43] : [235, 723, 185, 43], total)} aria-hidden="true">
                ✓
              </span>
            ) : null}

            {live && id === 'call' && calling ? (
              <>
                <span className="sp-wave" style={place([115, 175, 230, 230], total)} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="sp-timer" style={{ top: pct(498, total) }}>
                  {secs < 2 ? 'Connecting…' : `In call · 00:${String(secs - 1).padStart(2, '0')}`}
                </span>
                <span className="sp-hang" style={place([184, 900, 92, 92], total)} aria-hidden="true">
                  ✕
                </span>
              </>
            ) : null}
          </div>
        </div>
        {homeTabs ? (
          <div className="sp-tabbar" style={{ height: pct(TABBAR_H, SCREEN_H) }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the app's tab bar */}
            <img src="/app/tabbar-home.webp" alt="" width={720} height={138} draggable={false} />
          </div>
        ) : null}
        {live && interactive && m.tabs ? tabSpots.map((s, i) => spotButton(s, SCREEN_H, `t${i}`)) : null}
      </>
    );
  };

  return (
    <div ref={rootRef} className="sp" data-status={meta.status}>
      <div className="sp-view">
        {nav.from ? (
          <div key={`out-${nav.n}`} className={`sp-layer is-out ${nav.dir}`} aria-hidden="true" inert>
            {content(nav.from, false)}
          </div>
        ) : null}
        <div key={`in-${nav.n}`} className={`sp-layer is-in ${nav.n ? nav.dir : ''}`}>
          {content(nav.id, true)}
        </div>
      </div>

      <div className="sp-status" aria-hidden="true">
        <span>9:41</span>
        <span className="sp-icons">
          <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
            <rect x="0" y="7" width="3" height="4" rx="1" />
            <rect x="4.5" y="5" width="3" height="6" rx="1" />
            <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
            <rect x="13" y="0" width="3" height="11" rx="1" />
          </svg>
          <svg width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor">
            <rect x=".5" y=".5" width="18" height="10" rx="3" />
            <rect x="2.5" y="2.5" width="13" height="6" rx="1.5" fill="currentColor" stroke="none" />
            <path d="M20.5 4v3" />
          </svg>
        </span>
      </div>

      {banner ? <div className="sp-banner">{banner}</div> : null}
      {toast ? (
        <div className="sp-toast" role="status">
          <span aria-hidden="true">✓</span>
          {toast}
        </div>
      ) : null}
      {tap ? <span key={tap.k} className="sp-ripple" style={{ left: `${tap.x}%`, top: `${tap.y}%` }} aria-hidden="true" /> : null}
    </div>
  );
}
