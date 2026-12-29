type WaveLinesProps = {
  className?: string;
  lines?: number;
  /** Changes the rhythm of the curves so neighbouring sections differ. */
  phase?: number;
};

const WIDTH = 1440;
const HEIGHT = 320;
const STEPS = 24;

function wavePath(line: number, lines: number, phase: number) {
  const base = 70 + (line / Math.max(lines - 1, 1)) * 180;
  const points = Array.from({ length: STEPS + 1 }, (_, step) => {
    const t = step / STEPS;
    const swell = Math.sin(t * Math.PI * 2.2 + phase + line * 0.16) * (44 - line * 3);
    const ripple = Math.sin(t * Math.PI * 5.4 + phase * 1.7 + line * 0.32) * (6 + line * 1.6);
    return [t * WIDTH, base + swell + ripple] as const;
  });

  return points.reduce((d, [x, y], index) => {
    if (index === 0) return `M${x.toFixed(0)} ${y.toFixed(1)}`;
    const [px, py] = points[index - 1];
    const mid = ((px + x) / 2).toFixed(0);
    return `${d}C${mid} ${py.toFixed(1)} ${mid} ${y.toFixed(1)} ${x.toFixed(0)} ${y.toFixed(1)}`;
  }, "");
}

/** Thin contour lines, like a water surface profile on a drawing. Decorative only. */
export function WaveLines({ className = "", lines = 8, phase = 0 }: WaveLinesProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none absolute ${className}`}
    >
      {Array.from({ length: lines }, (_, line) => (
        <path
          key={line}
          d={wavePath(line, lines, phase)}
          stroke="currentColor"
          strokeWidth={1}
          strokeOpacity={0.9 - line * 0.09}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
