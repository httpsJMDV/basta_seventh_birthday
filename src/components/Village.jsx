const LIGHT_COLORS = ['#ffd76a', '#ff8fb3', '#8fd3ff'];
const LIGHT_PLACES = [
  [0, -30],
  [-6, -18],
  [6, -14],
  [-9, -2],
  [2, -4],
  [11, 4],
  [-4, 6]
];

/** A pine tree. "isLit" adds Christmas lights and a star. */
function Pine({ x, y, size = 1, isLit = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M-3 8h6v12h-6zM0-46L13-22H7L17-6H10L21 11H-21L-10-6H-17L-7-22H-13z"
        fill="currentColor"
      />
      {isLit && (
        <>
          <path
            d="M0-56l2.6 6 6.4.6-4.9 4.2 1.5 6.3L0-42.2l-5.6 3.3 1.5-6.3-4.9-4.2 6.4-.6z"
            fill="#ffd76a"
          />
          {LIGHT_PLACES.map(([cx, cy], i) => (
            <circle
              key={cy}
              className={i % 2 ? 'bulb bulb-late' : 'bulb'}
              cx={cx}
              cy={cy}
              r="2.2"
              fill={LIGHT_COLORS[i % LIGHT_COLORS.length]}
            />
          ))}
        </>
      )}
    </g>
  );
}

/** A cosy little house with a chimney and warm windows. */
function House({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M4 16h32v24H4zM27-2h6v12h-6z" fill="currentColor" />
      <path d="M-2 18L20-2l22 20z" fill="currentColor" />
      <path d="M-2 18L20-2l22 20-4 1L20 3 2 19z" fill="#fff" opacity="0.55" />
      <path className="window-light" d="M9 23h8v9H9zM23 23h8v9h-8z" />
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

/** The mountains at the bottom of every screen. Their colours follow the time of day. */
export default function Village() {
  return (
    <svg className="village" viewBox="0 0 360 260" preserveAspectRatio="xMidYMax meet">
      <g className="land land-far">
        <path
          d="M-1000 180L-900 90-800 140-700 60-600 130-500 80-400 150-300 80-220 130-130 50-60 140-10 70 20 100 72 30 112 86 150 52 196 104 246 22 296 88 330 56 372 104 440 60 520 120 610 50 700 120 790 60 890 130 1000 70 1120 140 1240 80 1360 170V260H-1000z"
          fill="currentColor"
        />
        <path d="M72 30L112 86 136 150H82zM246 22L296 88 312 150H252z" fill="#000" opacity="0.1" />
        <path
          className="snowcap"
          d="M72 30L54.2 54 62 51 70 60 79 50 89.9 55zM246 22L229 50 238 47 246 58 255 47 268.7 52zM150 52L134.4 66 143 65 149 72 155 64 164.2 68zM330 56L315 70 323 69 330 77 336 68 344 72z"
        />
      </g>
      <g className="land land-middle">
        <Pine x={34} y={136} size={0.62} />
        <Pine x={52} y={140} size={0.5} />
        <Pine x={128} y={150} size={0.42} />
        <Pine x={222} y={152} size={0.42} />
        <Pine x={306} y={138} size={0.6} />
        <Pine x={-70} y={148} size={0.7} />
        <Pine x={-150} y={152} size={0.55} />
        <Pine x={470} y={148} size={0.7} />
        <Pine x={560} y={156} size={0.55} />
        <House x={-16} y={106} />
        <Chapel x={327} y={98} />
        <path
          d="M-1000 170L-60 156Q-10 132 40 146 84 126 130 154 180 138 232 156 286 128 340 144L420 140 1360 170V260H-1000z"
          fill="currentColor"
        />
      </g>
      <g className="land land-near">
        <Pine x={-110} y={196} size={1} />
        <Pine x={-200} y={198} size={1.2} />
        <House x={-290} y={172} />
        <Pine x={450} y={188} size={1.1} isLit />
        <Pine x={520} y={192} size={0.9} />
        <House x={590} y={168} />
        <Pine x={680} y={194} size={1.1} />
        <Pine x={44} y={186} size={0.7} />
        <Pine x={318} y={190} size={0.7} />
        <House x={336} y={164} size={1.05} />
        <Pine x={13} y={184} size={1.05} isLit />
        <path
          d="M-1000 210L-60 206Q60 186 190 208 290 220 420 196L1360 206V260H-1000z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
