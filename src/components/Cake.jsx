const CANDLES = [28, 42, 56, 70, 84, 98, 112]; // seven candles for her seventh birthday
const CANDLE_COLORS = ['#e0262f', '#ffffff'];

/** The candles go out one by one when "isBlownOut" is set. */
export default function Cake({ isBlownOut = false }) {
  return (
    <svg
      className={isBlownOut ? 'cake is-blown-out' : 'cake'}
      viewBox="0 0 140 120"
      role="img"
      aria-label="A birthday cake with candles"
    >
      {CANDLES.map((x, i) => (
        <g key={x}>
          <path
            className="flame"
            style={{ transitionDelay: `${i * 0.28}s`, transformOrigin: `${x}px 20px` }}
            d={`M${x} 6q7 9 0 14-7-5 0-14z`}
            fill="#ff7a1a"
            stroke="#5a3e36"
            strokeWidth="1.5"
          />
          <path
            className="smoke"
            style={{ animationDelay: `${i * 0.28 + 0.15}s` }}
            d={`M${x} 20q-4-5 0-9t0-9`}
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d={`M${x} 22v22`} stroke="#5a3e36" strokeWidth="8" />
          <path d={`M${x} 24v20`} stroke={CANDLE_COLORS[i % 2]} strokeWidth="4.5" />
        </g>
      ))}
      <g stroke="#5a3e36" strokeWidth="3.4" strokeLinejoin="round">
        <path d="M16 44h108v28H16z" fill="#ff4f9a" />
        <path d="M6 72h128v38H6z" fill="#fff" />
        <path
          d="M16 44h108v10q-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0z"
          fill="#fff"
        />
        <path
          d="M6 72h128v10q-10 13-21 0-11 13-22 0-10 13-21 0-11 13-22 0-10 13-21 0-11 13-21 0z"
          fill="#e0262f"
        />
        <path d="M2 111h136" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g fill="#0d8f5b">
        <circle cx="27" cy="100" r="4" />
        <circle cx="70" cy="100" r="4" />
        <circle cx="113" cy="100" r="4" />
      </g>
    </svg>
  );
}
