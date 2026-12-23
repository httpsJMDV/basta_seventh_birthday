import Garland from './Garland.jsx';
import Village from './Village.jsx';

const TIMES = ['dusk', 'evening', 'night', 'morning'];

// Fixed positions, so the sky looks balanced on every phone.
const STARS = [
  [6, 14],
  [15, 31],
  [24, 9],
  [33, 22],
  [44, 12],
  [55, 27],
  [63, 8],
  [71, 19],
  [80, 33],
  [91, 11],
  [96, 26],
  [9, 42],
  [49, 36],
  [87, 44]
].map(([left, top], i) => ({ left: `${left}%`, top: `${top}%`, size: 2 + (i % 3) }));
const SPARKLES = [
  { left: '19%', top: '20%' },
  { left: '84%', top: '24%' },
  { left: '5%', top: '29%' },
  { left: '69%', top: '11%' }
];
const FLAKES = [4, 14, 25, 36, 47, 58, 69, 80, 91].map((left, i) => ({
  left: `${left}%`,
  size: 4 + ((i * 5) % 4) * 1.5,
  duration: 10 + ((i * 7) % 6),
  delay: -((i * 5) % 14) // already falling when the page opens
}));

/** One world behind every screen. The time goes from sunset to Christmas morning. */
export default function Scene({ time, hasMoon }) {
  return (
    <div className={`scene is-${time}`} aria-hidden="true">
      {TIMES.map((name) => (
        <div key={name} className={`light light-${name}`} />
      ))}
      <div className="stars">
        {STARS.map(({ left, top, size }) => (
          <i key={left} className="dot" style={{ left, top, width: size, height: size }} />
        ))}
        {SPARKLES.map(({ left, top }, i) => (
          <svg
            key={left}
            className="star"
            viewBox="0 0 20 20"
            style={{ left, top, animationDelay: `${-i * 0.5}s` }}
          >
            <path d="M10 0q1 9 10 10-9 1-10 10Q9 11 0 10 9 9 10 0z" fill="#ffe08a" />
          </svg>
        ))}
      </div>
      {hasMoon && <div className="moon" />}
      <div className="sun" />
      <Village />
      {FLAKES.map(({ left, size, duration, delay }) => (
        <b
          key={left}
          className="flake"
          style={{
            left,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`
          }}
        />
      ))}
      <Garland />
    </div>
  );
}
