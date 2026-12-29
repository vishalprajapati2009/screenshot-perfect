// Abstract geometry in the language of an engineering drawing. It does not depict a product.
const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: Number((400 + radius * Math.cos(angle)).toFixed(2)),
    y: Number((400 + radius * Math.sin(angle)).toFixed(2)),
  };
};
const holes = Array.from({ length: 8 }, (_, i) => point(262, i * 45 + 22.5));
const ticks = Array.from({ length: 72 }, (_, i) => ({
  a: point(i % 6 === 0 ? 358 : 366, i * 5),
  b: point(376, i * 5),
}));

export function Drawing({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const start = point(376, -78);
  const end = point(376, -14);
  const sweepStart = point(376, -90);
  const sweepEnd = point(376, -58);
  return (
    <svg viewBox="0 0 800 800" fill="none" aria-hidden="true" className={className}>
      <g className="stroke-steel" strokeWidth="1">
        <g className={animated ? "hero-drawing-orbit" : undefined} opacity="0.35">
          {ticks.map((t, i) => (
            <line key={i} x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} />
          ))}
          <circle cx="400" cy="400" r="376" />
          <circle cx="400" cy="400" r="262" strokeDasharray="18 6 3 6" />
        </g>
        <g opacity="0.3" strokeDasharray="30 8 6 8">
          <path d="M400 0V800M0 400H800" />
          <path d="M117 117 683 683M683 117 117 683" />
        </g>
        <circle
          cx="400"
          cy="400"
          r="322"
          className="fill-card"
          fillOpacity="0.75"
          strokeWidth="2"
        />
        <circle cx="400" cy="400" r="312" opacity="0.4" />
        {holes.map((h) => (
          <g key={`${h.x}-${h.y}`}>
            <circle cx={h.x} cy={h.y} r="25" className="fill-background" strokeWidth="1.5" />
            <circle cx={h.x} cy={h.y} r="16" opacity="0.5" />
            <path d={`M${h.x - 34} ${h.y}h68M${h.x} ${h.y - 34}v68`} opacity="0.35" />
          </g>
        ))}
        <circle cx="400" cy="400" r="186" className="fill-muted" strokeWidth="2" />
        <circle cx="400" cy="400" r="174" opacity="0.4" />
        <circle cx="400" cy="400" r="116" className="fill-ink" strokeWidth="2" />
        <circle cx="400" cy="400" r="104" opacity="0.4" />
        <path d="M380 400h40M400 380v40" />
      </g>
      {animated && (
        <g className="hero-drawing-sweep">
          <path
            d={`M400 400L${sweepStart.x} ${sweepStart.y}A376 376 0 0 1 ${sweepEnd.x} ${sweepEnd.y}Z`}
            className="fill-signal"
          />
          <path
            d={`M400 400L${sweepStart.x} ${sweepStart.y}`}
            className="stroke-signal"
            strokeWidth="2"
          />
        </g>
      )}
      <path
        d={`M${start.x} ${start.y}A376 376 0 0 1 ${end.x} ${end.y}`}
        className={animated ? "stroke-signal hero-drawing-accent" : "stroke-signal"}
        strokeWidth="5"
      />
    </svg>
  );
}
