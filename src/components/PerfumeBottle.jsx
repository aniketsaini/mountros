import { useId } from 'react';

/**
 * Illustrated perfume bottle (pure SVG, scales to any size).
 * Stands in for product photography until real photos are available.
 *
 * props: shape = 'square' | 'round' | 'tall' | 'arch'
 *        liquid = perfume colour, cap = cap colour
 */

// Each shape: the glass body, where the neck/cap sit, and where the label goes.
const SHAPES = {
  square: {
    body: <rect x="38" y="112" width="124" height="150" rx="16" />,
    cap: <rect x="70" y="36" width="60" height="58" rx="6" />,
    neckY: 92,
    labelY: 196,
  },
  tall: {
    body: <rect x="56" y="100" width="88" height="164" rx="12" />,
    cap: <rect x="76" y="30" width="48" height="52" rx="5" />,
    neckY: 80,
    labelY: 190,
  },
  round: {
    body: <circle cx="100" cy="186" r="76" />,
    cap: <rect x="78" y="42" width="44" height="46" rx="10" />,
    neckY: 86,
    labelY: 192,
  },
  arch: {
    body: <path d="M40 250V160a60 60 0 0 1 120 0v90a12 12 0 0 1-12 12H52a12 12 0 0 1-12-12z" />,
    cap: <circle cx="100" cy="58" r="26" />,
    neckY: 82,
    labelY: 198,
  },
};

export default function PerfumeBottle({ shape = 'square', liquid = '#e0a04a', cap = '#1d1414', className = '' }) {
  const id = useId();
  const { body, cap: capShape, neckY, labelY } = SHAPES[shape] ?? SHAPES.square;

  return (
    <svg className={className} viewBox="0 0 200 280" role="img" aria-label="Mountros perfume bottle">
      <defs>
        <clipPath id={`${id}-body`}>{body}</clipPath>
        <linearGradient id={`${id}-liquid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={liquid} stopOpacity="0.75" />
          <stop offset="1" stopColor={liquid} />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* soft shadow under the bottle */}
      <ellipse cx="100" cy="266" rx="70" ry="8" fill="#000" opacity="0.12" />

      {/* neck + cap */}
      <rect x="84" y={neckY} width="32" height="34" rx="3" fill="#d9c9a3" />
      <g fill={cap}>{capShape}</g>

      {/* glass body */}
      <g fill="#fff" opacity="0.55">
        {body}
      </g>
      <g clipPath={`url(#${id}-body)`}>
        <rect x="0" y="128" width="200" height="160" fill={`url(#${id}-liquid)`} />
        <rect x="0" y="128" width="200" height="5" fill="#fff" opacity="0.35" />
        <rect x="46" y="100" width="16" height="170" fill={`url(#${id}-shine)`} opacity="0.7" />
        <rect x="150" y="100" width="6" height="170" fill="#fff" opacity="0.25" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="3" opacity="0.8">
        {body}
      </g>

      {/* label */}
      <rect x="68" y={labelY - 16} width="64" height="32" rx="3" fill="#fbf6ef" opacity="0.94" />
      <text
        x="100"
        y={labelY + 1}
        textAnchor="middle"
        fontFamily="'Playfair Display Variable', Georgia, serif"
        fontStyle="italic"
        fontSize="11"
        fill="#640f16"
      >
        Mountros
      </text>
      <text x="100" y={labelY + 10} textAnchor="middle" fontFamily="sans-serif" fontSize="4" letterSpacing="1.2" fill="#6f6360">
        EAU DE PARFUM
      </text>
    </svg>
  );
}
