const R = 10;

/** The lit part of a moon that is growing; `lit` runs from 0 (new) to 1 (full). */
const litPart = (lit: number) => {
  const bulge = R * Math.abs(1 - 2 * lit);
  return `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${bulge} ${R} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-R}`;
};

// Bigger towards the full moon in the middle.
const PHASES = [0.16, 0.5, 0.82, 1, 0.82, 0.5, 0.16].map((lit, i) => ({
  lit,
  x: [16, 56, 104, 160, 216, 264, 304][i],
  size: 0.62 + lit * 0.5,
  shrinking: i > 3,
}));

/** An ornament: the moon from new to full and back, in the colours of the theme. Says nothing, so it is not read out. */
export default function MoonPhases() {
  return (
    <svg className="moon-phases" viewBox="0 0 320 28" aria-hidden="true" focusable="false">
      {PHASES.map(({ lit, x, size, shrinking }) => (
        <g key={x} transform={`translate(${x} 14) scale(${shrinking ? -size : size} ${size})`}>
          <circle r={R} />
          <path d={litPart(lit)} />
        </g>
      ))}
    </svg>
  );
}
