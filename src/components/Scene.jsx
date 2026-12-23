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
      <div className="grain" />
      <Garland />
    </div>
  );
}
