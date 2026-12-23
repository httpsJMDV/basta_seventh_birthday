// Fixed positions, so the sky looks balanced on every phone.
const FLAKES = [4, 13, 21, 30, 38, 47, 55, 63, 72, 80, 88, 96].map((left, i) => ({
  left: `${left}%`,
  size: 5 + ((i * 5) % 4) * 2,
  duration: 8 + ((i * 7) % 6),
  delay: -((i * 5) % 13) // already falling when the screen opens
}));
const STARS = [
  { left: '30%', top: 58 },
  { left: '64%', top: 48 },
  { left: '6%', top: 176 },
  { left: '90%', top: 190 },
  { left: '48%', top: 40 }
];

/** Gentle snow, with twinkling stars on the start and end screens. */
export default function Sky({ hasStars = false, hasHill = false }) {
  return (
    <div className="sky" aria-hidden="true">
      {hasStars &&
        STARS.map(({ left, top }, i) => (
          <svg
            key={left}
            className="star"
            viewBox="0 0 20 20"
            style={{ left, top, animationDelay: `${-i * 0.5}s` }}
          >
            <path d="M10 0q1 9 10 10-9 1-10 10Q9 11 0 10 9 9 10 0z" fill="#ffd95a" />
          </svg>
        ))}
      {hasHill && <div className="snow-hill" />}
      {FLAKES.map(({ left, size, duration, delay }) => (
        <i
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
    </div>
  );
}
