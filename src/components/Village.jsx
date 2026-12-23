/** A nipa hut on stilts, with a warm window. */
function Hut({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M6 30v12M34 30v12M20 30v12" stroke="currentColor" strokeWidth="3" />
      <path d="M4 14h32v18H4z" fill="currentColor" />
      <path d="M-4 17L9-3h22l13 20z" fill="currentColor" />
      <path d="M-4 17L9-3h22l13 20z" fill="#fff" opacity="0.09" />
      <path className="window-light" d="M10 20h8v8h-8zM23 20h8v8h-8z" />
    </g>
  );
}

function Chapel({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="currentColor">
      <path d="M0 22L20 8l20 14v24H0z" />
      <path d="M12 14L20-6l8 20v10H12z" />
      <path d="M19-16h2v4h4v2h-4v6h-2v-6h-4v-2h4z" />
      <path className="window-light" d="M16 46V35q4-6 8 0v11zM18 12q2-4 4 0v6h-4z" />
    </g>
  );
}

function Palm({ x, y, size = 1, lean = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size * lean} ${size})`}>
      <path
        d="M0 70Q2 34 14 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M14 4Q-4-10-20 6-4 0 14 4zM14 4Q4-20-12-20 6-12 14 4zM14 4Q20-20 36-18 20-10 14 4zM14 4Q34-8 46 10 30 0 14 4zM14 4Q28 8 32 26 20 14 14 4zM14 4Q0 8-4 24 4 12 14 4z"
        fill="currentColor"
      />
    </g>
  );
}

/** The land at the bottom of every screen. Its colours change with the time of day. */
export default function Village() {
  return (
    <svg className="village" viewBox="0 0 360 260" preserveAspectRatio="xMidYMax slice">
      <g className="land land-far">
        <path
          d="M-60 120Q10 44 86 98 150 24 226 90 282 46 330 78 380 60 420 100V260H-60z"
          fill="currentColor"
        />
      </g>
      <g className="land land-middle">
        <Palm x={52} y={82} size={0.8} lean={-1} />
        <Hut x={-16} y={98} size={1.05} />
        <Chapel x={327} y={94} />
        <Palm x={304} y={72} size={0.95} />
        <path d="M-60 150Q60 112 180 146 290 116 420 150V260H-60z" fill="currentColor" />
      </g>
      <g className="land land-near">
        <Hut x={332} y={160} size={1.15} />
        <Palm x={14} y={140} size={1.05} />
        <path d="M-60 208Q70 178 190 204 290 220 420 190V260H-60z" fill="currentColor" />
      </g>
    </svg>
  );
}
