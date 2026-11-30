import { HeroSpotlight } from '@/components/HeroSpotlight';
import { GeometricPattern } from '@/components/Pattern';

/**
 * The background every page's top hero shares: the site's eight-point-star
 * pattern, softly blurred and darker toward the edges, lit under the cursor by
 * the spotlight (tight focus, very smooth follow, mint) with its lit lines
 * blurred too. Drop it as the first child of a `relative overflow-hidden`
 * section; everything after it should be `relative` so it sits on top.
 */
export function HeroBackground() {
  return (
    <>
      <div className="hero-bg" aria-hidden="true">
        <GeometricPattern className="hero-bg-pattern absolute inset-0 h-full w-full" opacity={0.1} stroke="#FADB8A" />
        <div className="hero-bg-vignette" />
      </div>
      <HeroSpotlight blur={1.2} />
    </>
  );
}
