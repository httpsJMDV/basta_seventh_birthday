import { useEffect, useState } from 'react';

const COLUMNS = 5;
const ROWS = 7;
const GAP = 4;

// Where each of the 25 photos goes: two full rows, then a slanting leg.
const PLACES = [
  ...[0, 1].flatMap((row) => [0, 1, 2, 3, 4].map((column) => ({ row, column }))),
  ...[2, 3, 4, 5, 6].flatMap((row) =>
    [0, 1, 2].map((step) => ({ row, column: 2 - (row - 2) * 0.4 + step }))
  )
];

function getScattered(index) {
  const angle = index * 2.4; // spreads the photos evenly all around
  return `translate(${Math.cos(angle) * 460}px, ${Math.sin(angle) * 460}px) rotate(${
    ((index * 47) % 120) - 60
  }deg) scale(0.5)`;
}

/** All her photos fly in and form a big 7. They come from one 5 x 5 picture. */
export default function PhotoSeven({ picture, stage }) {
  const [isGathered, setIsGathered] = useState(false);
  const tile = Math.floor(Math.min((stage.width - 48) / COLUMNS, (stage.height - 16) / ROWS));

  useEffect(() => {
    const timer = setTimeout(() => setIsGathered(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="seven"
      role="img"
      aria-label="All her photos, in the shape of a seven"
      style={{ width: tile * COLUMNS, height: tile * ROWS }}
    >
      {PLACES.map(({ row, column }, index) => (
        <i
          key={index}
          className="tile"
          style={{
            width: tile - GAP,
            height: tile - GAP,
            backgroundImage: `url(${picture})`,
            backgroundPosition: `${(index % 5) * 25}% ${Math.floor(index / 5) * 25}%`,
            opacity: isGathered ? 1 : 0,
            transform: isGathered
              ? `translate(${column * tile + GAP / 2}px, ${row * tile + GAP / 2}px)`
              : getScattered(index),
            transitionDelay: `${index * 80}ms`
          }}
        />
      ))}
    </div>
  );
}
