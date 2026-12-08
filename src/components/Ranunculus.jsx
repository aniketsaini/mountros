/**
 * Illustrated white ranunculus flowers for the hero.
 *
 * <FlowerDefs /> draws the flower once as an SVG <symbol>.
 * <Flower />     re-uses that drawing, so twenty flowers cost about the same as one.
 */

// Petal rings from the outside in: distance from centre, petal size, petal count, rotation.
const RINGS = [
  { distance: 60, rx: 38, ry: 31, count: 9, turn: 0 },
  { distance: 47, rx: 32, ry: 26, count: 9, turn: 20 },
  { distance: 35, rx: 26, ry: 21, count: 8, turn: 8 },
  { distance: 24, rx: 20, ry: 16, count: 7, turn: 30 },
  { distance: 15, rx: 14, ry: 12, count: 6, turn: 12 },
  { distance: 7, rx: 10, ry: 8, count: 5, turn: 40 },
];

export function FlowerDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="petal-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset="0.55" stopColor="#f6f0e4" />
          <stop offset="1" stopColor="#cfc5b0" />
        </linearGradient>
        <radialGradient id="flower-heart">
          <stop offset="0" stopColor="#aab87a" />
          <stop offset="1" stopColor="#e4e3bd" />
        </radialGradient>

        <symbol id="ranunculus" viewBox="-100 -100 200 200" overflow="visible">
          {RINGS.map((ring) =>
            Array.from({ length: ring.count }, (_, index) => (
              <ellipse
                key={`${ring.distance}-${index}`}
                cx="0"
                cy={-ring.distance}
                rx={ring.rx}
                ry={ring.ry}
                fill="url(#petal-fill)"
                stroke="#b9ad96"
                strokeOpacity="0.35"
                strokeWidth="0.8"
                transform={`rotate(${ring.turn + (360 / ring.count) * index})`}
              />
            )),
          )}
          <circle r="7" fill="url(#flower-heart)" />
        </symbol>
      </defs>
    </svg>
  );
}

/**
 * One flower. Position and size come from CSS via `className` / `style`.
 * `stem` adds a curved green stem below the bloom.
 */
export function Flower({ className = '', style, stem = false }) {
  return (
    <svg className={`flower ${className}`} style={style} viewBox="-100 -100 200 200" overflow="visible" aria-hidden="true">
      {stem && (
        <path d="M0 30 C 10 160, -40 300, 20 520" fill="none" stroke="#5e7a3c" strokeWidth="7" strokeLinecap="round" />
      )}
      <use href="#ranunculus" x="-100" y="-100" width="200" height="200" />
    </svg>
  );
}
