import { useId } from 'react';

/**
 * Background for the "six things" showcase: clusters of ornate eight-point
 * star tiles (Moroccan/Andalusian zellige style) scattered down the right of
 * the section, weathered so they fade in and out unevenly over a softly
 * mottled ground — drawn as vector art in the heroes' palette: dark green
 * ground, gold (#FADB8A) linework, darker green star centres. Static: no
 * motion, no cursor tracking.
 *
 * Positioned against the enclosing `relative overflow-hidden` section.
 */

const T = 120; // tile size
const M = T / 2;

/** Eight-point star (two overlapping squares) as one outline, scaled by `k`. */
function star(k: number): string {
  const ro = 53.7 * k; // tip radius
  const ri = 41.1 * k; // notch radius
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? ro : ri;
    const a = ((i * 22.5 - 90) * Math.PI) / 180;
    pts.push(`${(M + r * Math.cos(a)).toFixed(2)} ${(M + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** Rosette: 8 short petals and a ring at the centre. */
const ROSETTE = Array.from({ length: 8 }, (_, i) => {
  const a = ((i * 45 - 90) * Math.PI) / 180;
  const p = (r: number) => `${(M + r * Math.cos(a)).toFixed(2)} ${(M + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(6)}L${p(15)}`;
}).join('');

/** Spokes from each star tip out to the tile edge, so tiles join up. */
const LINKS = Array.from({ length: 8 }, (_, i) => {
  const a = ((i * 45 - 90) * Math.PI) / 180;
  const edge = i % 2 === 0 ? M : M * Math.SQRT2; // to edge midpoints / corners
  const p = (r: number) => `${(M + r * Math.cos(a)).toFixed(2)} ${(M + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(53.7)}L${p(edge)}`;
}).join('');

/** The small cross-and-diamond piece where four tiles meet (at a corner). */
function corner(x: number, y: number): string {
  const d = 11;
  return `M${x} ${y - d}L${x + d} ${y}L${x} ${y + d}L${x - d} ${y}Z M${x - 4} ${y}L${x + 4} ${y} M${x} ${y - 4}L${x} ${y + 4}`;
}
const CORNERS = [corner(0, 0), corner(T, 0), corner(0, T), corner(T, T)].join(' ');

/** A cluster: a stepped cross of full tiles with small tiles in its elbows. */
const CLUSTER: [number, number, number][] = [
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 1],
  [2, 1, 1],
  [1, 2, 1],
  [0.2, 0.2, 0.6],
  [2.2, 0.2, 0.6],
  [0.2, 2.2, 0.6],
  [2.2, 2.2, 0.6],
];

/** Where clusters sit, in a 1440 × 1300 frame (x, y, scale). */
const PLACES: [number, number, number][] = [
  [1180, -70, 0.62],
  [960, 150, 0.95],
  [1270, 470, 0.78],
  [620, 640, 0.55],
  [990, 860, 0.9],
  [1330, 1080, 0.5],
];

export function OrnateTiles() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const id = (s: string) => `ot-${s}-${uid}`;

  return (
    <div className="ornate" aria-hidden="true">
      <svg className="ornate-svg" viewBox="0 0 1440 1300" preserveAspectRatio="xMaxYMid slice">
        <defs>
          {/* One tile. */}
          <g id={id('tile')}>
            <path d={star(1)} className="ot-body" />
            <path d={star(1)} className="ot-line" />
            <path d={star(0.86)} className="ot-weave" />
            <path d={star(0.72)} className="ot-line" />
            <path d={star(0.45)} className="ot-core" />
            <path d={star(0.45)} className="ot-line" />
            <circle cx={M} cy={M} r={5} className="ot-line" />
            <path d={ROSETTE} className="ot-line" />
            <path d={LINKS} className="ot-line" />
            <path d={CORNERS} className="ot-line" />
          </g>
          {/* A cluster of tiles. */}
          <g id={id('cluster')}>
            {CLUSTER.map(([cx, cy, s], i) => (
              <use key={i} href={`#${id('tile')}`} transform={`translate(${cx * T} ${cy * T}) scale(${s})`} />
            ))}
          </g>

          {/* Weathering: irregular noise decides how much of each tile shows. */}
          <filter id={id('wear')} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="3" seed="7" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="2.6" intercept="-0.55" />
              <feFuncG type="linear" slope="2.6" intercept="-0.55" />
              <feFuncB type="linear" slope="2.6" intercept="-0.55" />
            </feComponentTransfer>
          </filter>
          <mask id={id('wear-mask')} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1300">
            <rect width="1440" height="1300" fill="#fff" filter={`url(#${id('wear')})`} />
          </mask>
          {/* Clear on the left, strongest on the right — like the reference. */}
          <linearGradient id={id('side')} x1="0" x2="1">
            <stop offset="0.25" stopColor="#000" />
            <stop offset="0.55" stopColor="#888" />
            <stop offset="0.85" stopColor="#fff" />
          </linearGradient>
          <mask id={id('side-mask')} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1300">
            <rect width="1440" height="1300" fill={`url(#${id('side')})`} />
          </mask>
        </defs>

        <g mask={`url(#${id('side-mask')})`}>
          <g mask={`url(#${id('wear-mask')})`}>
            {PLACES.map(([x, y, s], i) => (
              <use key={i} href={`#${id('cluster')}`} transform={`translate(${x} ${y}) scale(${s})`} />
            ))}
          </g>
        </g>
      </svg>
      {/* Soft mottled ground, in place of the reference's concrete. */}
      <div className="ornate-mottle" />
    </div>
  );
}
