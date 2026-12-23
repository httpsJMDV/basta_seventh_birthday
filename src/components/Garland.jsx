import { useRef } from 'react';
import useElementSize from '../lib/useElementSize.js';

// Glass colours: the bright middle, the glass itself, and its dark edge.
const GLASS = {
  red: ['#ffd9c2', '#e2382b', '#7d120f'],
  gold: ['#fffbe0', '#f5b32e', '#94590a'],
  green: ['#e4ffd9', '#2f9e4f', '#0d4a24'],
  blue: ['#dcf0ff', '#2f78c9', '#0f3266']
};
const ORDER = ['red', 'gold', 'green', 'blue'];
const TILTS = [-7, 4, 9, -4, 6, -9, 3]; // real bulbs never hang perfectly straight
const CURVE_WIDTH = 120; // about how wide each hanging curve is
const TOP = 4;
const DROP = 26; // how far the curve's control point hangs down
const BULB_SPOTS = [1 / 6, 1 / 2, 5 / 6]; // evenly spaced, also across two curves

/** Height of the wire at a spot between 0 and 1 along one curve. */
const getWireHeight = (spot) => TOP + 2 * DROP * spot * (1 - spot);

function GlassColors() {
  return (
    <defs>
      {ORDER.map((name) => {
        const [middle, glass, edge] = GLASS[name];
        return (
          <g key={name}>
            <radialGradient id={`glass-${name}`} cx="0.46" cy="0.4" r="0.62">
              <stop offset="0" stopColor={middle} />
              <stop offset="0.38" stopColor={glass} />
              <stop offset="1" stopColor={edge} />
            </radialGradient>
            <radialGradient id={`glow-${name}`}>
              <stop offset="0" stopColor={glass} stopOpacity="0.55" />
              <stop offset="0.45" stopColor={glass} stopOpacity="0.18" />
              <stop offset="1" stopColor={glass} stopOpacity="0" />
            </radialGradient>
          </g>
        );
      })}
      <linearGradient id="socket">
        <stop offset="0" stopColor="#0f2a1c" />
        <stop offset="0.35" stopColor="#3f6b4d" />
        <stop offset="1" stopColor="#0b2015" />
      </linearGradient>
    </defs>
  );
}

function Bulb({ x, y, index }) {
  const color = ORDER[index % ORDER.length];
  return (
    <g transform={`translate(${x} ${y}) rotate(${TILTS[index % TILTS.length]})`}>
      <circle
        className={index % 2 ? 'bulb bulb-late' : 'bulb'}
        cy="17"
        r="22"
        fill={`url(#glow-${color})`}
      />
      <path
        d="M-3.6 7.5C-7 11-7.2 17-4.6 21.5-3 24.5-1.2 26.5 0 28.5 1.2 26.5 3 24.5 4.6 21.5 7.2 17 7 11 3.6 7.5z"
        fill={`url(#glass-${color})`}
      />
      <path d="M-3.4 11.5q-1.6 4 .2 8" className="shine" />
      <path className="cap" d="M-3.4-1.5h6.8l.6 10h-8z" fill="url(#socket)" />
      <path d="M-3.7 2.5h7.4M-3.9 5.5h7.8" stroke="#0a1c12" strokeWidth="0.8" />
    </g>
  );
}

/** Christmas lights from edge to edge. Every bulb hangs exactly from the wire. */
export default function Garland() {
  const boxRef = useRef(null);
  const { width } = useElementSize(boxRef);
  const count = Math.max(Math.round(width / CURVE_WIDTH), 1);
  const curve = width / count;
  const curves = Array.from({ length: count }, (_, i) => i * curve);
  const wire = `M0 ${TOP}${curves.map(() => `q${curve / 2} ${DROP} ${curve} 0`).join('')}`;

  return (
    <div ref={boxRef} className="garland">
      <svg width={width} height="60" aria-hidden="true">
        <GlassColors />
        <path className="wire" d={wire} />
        <path className="wire-twist" d={wire} />
        {curves.flatMap((start, i) =>
          BULB_SPOTS.map((spot, j) => (
            <Bulb
              key={`${i}-${j}`}
              index={i * BULB_SPOTS.length + j}
              x={start + spot * curve}
              y={getWireHeight(spot)}
            />
          ))
        )}
      </svg>
    </div>
  );
}
