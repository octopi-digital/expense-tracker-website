'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { accents, icons } from '@/components/FeatureIndex';
import { Logo } from '@/components/Logo';
import { features, navLinks, site } from '@/lib/site';

/**
 * The site header.
 *
 *  - At the top of a page: a full-width transparent bar over the hero. Once
 *    the page scrolls it draws in to a floating capsule of dark glass, with
 *    a thin green-to-gold line along its bottom showing how far down the
 *    page you are. Scrolling down a long way tucks it away; scrolling up
 *    brings it back.
 *  - Each link carries a line icon. The current page becomes a solid green
 *    pill (it pops in on arrival); hovering another link lifts its icon,
 *    tints it green and sets a small dot under it.
 *  - "Features" opens a panel: the six features with their icons.
 *  - Small screens get a full-screen menu: numbered links and the features.
 */

const FEATURES_HREF = '/features';

/** Line icons for the menu, drawn on a 24px grid at one stroke weight. */
const navIcons: Record<string, React.ReactNode> = {
  '/why': (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v.5h6V15c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3Z" />
    </>
  ),
  '/benefits': (
    <>
      <path d="M12 3.5 14.2 9l5.8.4-4.4 3.8 1.4 5.7L12 15.8 7 18.9l1.4-5.7L4 9.4 9.8 9 12 3.5Z" />
    </>
  ),
  '/features': (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="3.25" />
    </>
  ),
  '/guide': (
    <>
      <path d="M12 6.5C10.3 5.2 7.9 4.5 4.5 4.5v13c3.4 0 5.8.7 7.5 2 1.7-1.3 4.1-2 7.5-2v-13c-3.4 0-5.8.7-7.5 2Z" />
      <path d="M12 6.5v13" />
    </>
  ),
  '/zakat': (
    <>
      <path d="M3.5 13.5h3l3.2 1.2h3.1a1.6 1.6 0 0 1 0 3.2H9.5" />
      <path d="M12.8 17.9 18 16a1.6 1.6 0 0 1 1.5 2.7l-5.6 2.8a3 3 0 0 1-2 .2L3.5 19.5" />
      <circle cx="15" cy="7.5" r="3.5" />
    </>
  ),
  '/pricing': (
    <>
      <path d="M3.5 12.2V4.8c0-.7.6-1.3 1.3-1.3h7.4c.3 0 .7.1.9.4l7.4 7.4c.5.5.5 1.3 0 1.8l-7.4 7.4c-.5.5-1.3.5-1.8 0l-7.4-7.4a1.3 1.3 0 0 1-.4-.9Z" />
      <circle cx="8.3" cy="8.3" r="1.4" />
    </>
  ),
  '/support': (
    <>
      <path d="M4.5 13.5v-1.8a7.5 7.5 0 0 1 15 0v1.8" />
      <rect x="3.5" y="13" width="4" height="6" rx="1.6" />
      <rect x="16.5" y="13" width="4" height="6" rx="1.6" />
      <path d="M18.5 19c0 1.4-1.8 2-4.5 2" />
    </>
  ),
};

function NavIcon({ href }: { href: string }) {
  return (
    <span className="nx-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {navIcons[href]}
      </svg>
    </span>
  );
}

function ArrowDisc() {
  return (
    <span className="nx-cta-disc" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h13m-5-6 6 6-6 6" />
      </svg>
    </span>
  );
}

function FeatureIcon({ slug, accent }: { slug: string; accent: string }) {
  return (
    <span className="nx-fico" style={{ '--ac': accent } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        {icons[slug]}
      </svg>
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const railRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (megaTimer.current) clearTimeout(megaTimer.current);
    },
    [],
  );

  // ---- scroll: capsule, tuck away, progress
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - lastY) > 6) {
          setTucked(y > lastY && y > 520);
          lastY = y;
        }
        const max = document.documentElement.scrollHeight - window.innerHeight;
        headerRef.current?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // ---- bring the bar back when the cursor reaches the top edge, even without scrolling
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.clientY <= 72) setTucked(false);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // ---- the features panel: opens on hover/focus, closes a beat after leaving
  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMega(true);
  };
  const closeMega = (delay = 160) => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    megaTimer.current = setTimeout(() => setMega(false), delay);
  };

  // Close menus on route change.
  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  // Lock the page behind the mobile menu; Escape closes either menu.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const cls = [
    'nx',
    scrolled && 'is-scrolled',
    tucked && !open && !mega && 'is-tucked',
    open && 'is-open',
    mega && 'is-mega',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={cls}>
      <div className="nx-shell">
        <nav className="nx-bar" aria-label="Main">
          <Link href="/" aria-label="Deenomics home" className="nx-logo">
            <Logo tone="light" />
          </Link>

          <div
            ref={railRef}
            onMouseLeave={() => closeMega()}
            className="nx-rail nav-rail"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              const isFeatures = link.href === FEATURES_HREF;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-nav={link.href}
                  aria-current={active ? 'page' : undefined}
                  aria-haspopup={isFeatures ? 'true' : undefined}
                  aria-expanded={isFeatures ? mega : undefined}
                  aria-controls={isFeatures ? 'nx-mega' : undefined}
                  onMouseEnter={() => (isFeatures ? openMega() : closeMega(0))}
                  onFocus={() => (isFeatures ? openMega() : closeMega(0))}
                  className={`nx-link${active ? ' is-active' : ''}${isFeatures && mega ? ' is-open' : ''}`}
                >
                  <NavIcon href={link.href} />
                  <span className="nx-lbl">{link.label}</span>
                  {isFeatures ? (
                    <svg className="nx-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m7 10 5 5 5-5" />
                    </svg>
                  ) : null}
                </Link>
              );
            })}
          </div>

          <div className="nx-end">
            <Link href="/download" className="nx-cta">
              Get the app
              <ArrowDisc />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="nx-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="nx-burger"
            >
              <span aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>

          <span className="nx-progress" aria-hidden="true" />
        </nav>

        {/* The features panel (wide screens). */}
        <div
          id="nx-mega"
          className="nx-mega"
          onMouseEnter={openMega}
          onMouseLeave={() => closeMega()}
          onFocus={openMega}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMega(0);
          }}
          inert={!mega}
        >
          <div className="nx-mega-in">
            <div className="nx-mega-grid">
              <p className="nx-mega-h">What Deenomics does</p>
              {features.map((f, i) => (
                <Link key={f.slug} href={`/features#${f.slug}`} className="nx-feat" style={{ '--i': i } as CSSProperties}>
                  <FeatureIcon slug={f.slug} accent={accents[f.accent].hex} />
                  <span>
                    <small style={{ color: accents[f.accent].hex }}>{f.eyebrow}</small>
                    <b>{f.title}</b>
                  </span>
                </Link>
              ))}
            </div>
            <div className="nx-mega-foot">
              <span>Six tools, one app, built around your deen.</span>
              <Link href={FEATURES_HREF}>
                See all features
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: the full-screen menu. */}
      <div id="nx-menu" className="nx-menu" inert={!open}>
        <ol className="nx-menu-list">
          {navLinks.map((link, i) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} style={{ '--i': i } as CSSProperties}>
                <Link href={link.href} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : undefined}>
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  <NavIcon href={link.href} />
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="nx-menu-feats" style={{ '--i': navLinks.length } as CSSProperties}>
          <p>Features</p>
          <div>
            {features.map((f) => (
              <Link key={f.slug} href={`/features#${f.slug}`}>
                <FeatureIcon slug={f.slug} accent={accents[f.accent].hex} />
                {f.eyebrow}
              </Link>
            ))}
          </div>
        </div>
        <div className="nx-menu-foot" style={{ '--i': navLinks.length + 1 } as CSSProperties}>
          <Link href="/download" className="nx-cta nx-cta-wide">
            Get the app
            <ArrowDisc />
          </Link>
          <a href={`mailto:${site.email}`} className="nx-mail">
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}
