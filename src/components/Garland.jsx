const BULB_COLORS = ['#ffd166', '#ff9dbd', '#8fd3ff', '#8ce0b4'];
const BULBS = Array.from({ length: 12 }, (_, i) => ({
  x: 15 + i * 30,
  y: i % 3 === 1 ? 19 : 14, // follows the curve of the wire
  color: BULB_COLORS[i % BULB_COLORS.length]
}));

/** A string of blinking Christmas lights across the top. */
export default function Garland() {
  return (
    <svg className="garland" viewBox="0 0 360 34" aria-hidden="true">
      <path
        d="M0 6q45 20 90 0t90 0 90 0 90 0"
        transform="translate(0 2)"
        fill="none"
        stroke="#231f2b"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {BULBS.map(({ x, y, color }, i) => (
        <g key={x} className={i % 2 ? 'bulb bulb-late' : 'bulb'}>
          <circle cx={x} cy={y + 3} r="9" fill={color} opacity="0.28" />
          <circle cx={x} cy={y + 3} r="4.5" fill={color} />
        </g>
      ))}
    </svg>
  );
}
