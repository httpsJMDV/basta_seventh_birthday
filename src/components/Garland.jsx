const BULB_COLORS = ['#ffc928', '#ffffff', '#ff4f9a', '#5fd3ff'];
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
        stroke="#111"
        strokeWidth="3"
      />
      {BULBS.map(({ x, y, color }, i) => (
        <g key={x} className={i % 2 ? 'bulb bulb-late' : 'bulb'}>
          <path d={`M${x - 3} ${y - 6}h6v5h-6z`} fill="#111" />
          <ellipse cx={x} cy={y + 6} rx="6" ry="8" fill={color} stroke="#111" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
