import cake from '../assets/cake.webp';
import CANDLES from '../assets/candles.json'; // where each of the seven wicks ends
import { useId } from 'react';

const TIME_BETWEEN = 0.28; // seconds between one candle and the next

/** The candles go out one by one when "isBlownOut" is set. */
export default function Cake({ isBlownOut = false }) {
  const id = useId().replace(/[^a-z0-9]/gi, '');

  return (
    <div
      className={isBlownOut ? 'cake is-blown-out' : 'cake'}
      role="img"
      aria-label="A birthday cake with seven candles"
    >
      <img src={cake} alt="" />
      {CANDLES.map(({ left, top }, i) => (
        <span key={left} className="candle" style={{ left: `${left}%`, top: `${top}%` }}>
          <svg
            className="flame"
            viewBox="0 0 40 60"
            style={{ transitionDelay: `${i * TIME_BETWEEN}s` }}
          >
            <defs>
              <radialGradient id={`${id}-glow${i}`}>
                <stop offset="0" stopColor="#ffc861" stopOpacity="0.75" />
                <stop offset="1" stopColor="#ff9a2e" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${id}-fire${i}`} cx="0.5" cy="0.72" r="0.6">
                <stop offset="0" stopColor="#fffbe6" />
                <stop offset="0.45" stopColor="#ffd45c" />
                <stop offset="1" stopColor="#ff7a1c" />
              </radialGradient>
            </defs>
            <circle cx="20" cy="36" r="20" fill={`url(#${id}-glow${i})`} />
            <path
              className="fire"
              style={{ animationDelay: `${-i * 0.17}s` }}
              d="M20 8q11 17 9 31-2 12-9 12t-9-12q-2-14 9-31z"
              fill={`url(#${id}-fire${i})`}
            />
          </svg>
          <svg
            className="smoke"
            viewBox="0 0 20 40"
            style={{ animationDelay: `${i * TIME_BETWEEN + 0.15}s` }}
          >
            <path
              d="M10 38q-8-9 0-18t0-18"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
