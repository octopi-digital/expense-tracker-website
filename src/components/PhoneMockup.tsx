import type { ReactNode } from 'react';
import { ShotPhone } from '@/components/ShotPhone';

/**
 * A device shell for the app screens. The screens are the real app
 * (screenshots that can be tapped, see ShotPhone); the wrappers below pick
 * where each placement starts and what it walks through on its own.
 */
export function PhoneFrame({
  children,
  className = '',
  glow = true,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      {glow ? (
        <div
          className="pointer-events-none absolute -inset-10 -z-10 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(25,204,80,0.28), transparent 68%)' }}
        />
      ) : null}
      <div className="relative w-[286px] rounded-[2.7rem] border border-white/12 bg-[#0b0f14] p-2.5 shadow-phone">
        <div className="relative overflow-hidden rounded-[2.15rem] bg-white">
          {/* Dynamic-island style cutout. */}
          <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-[1.1rem] w-[4.6rem] -translate-x-1/2 rounded-full bg-[#0b0f14]" />
          {children}
        </div>
      </div>
    </div>
  );
}

export function HomeScreen() {
  return <ShotPhone screen="home" />;
}

export function ZakatScreen() {
  return <ShotPhone screen="zakat" tour={['zakat', 'sadaqah']} />;
}
