const LIGHTS = [
  { x: 60, y: 46, color: '#e0262f' },
  { x: 47, y: 62, color: '#ffc928' },
  { x: 72, y: 72, color: '#ff8fbd' },
  { x: 38, y: 92, color: '#ff8fbd' },
  { x: 62, y: 98, color: '#ffc928' },
  { x: 84, y: 106, color: '#e0262f' },
  { x: 30, y: 124, color: '#e0262f' },
  { x: 54, y: 130, color: '#fff' },
  { x: 78, y: 134, color: '#ff8fbd' }
];

export default function Tree({ size }) {
  return (
    <svg className={`tree tree-${size}`} viewBox="0 0 120 176" aria-hidden="true">
      <g stroke="#5a3e36" strokeWidth="3.4" strokeLinejoin="round">
        <path d="M52 142h16v28H52z" fill="#8a5232" />
        <path d="M60 78l48 66q-48 14-96 0z" fill="#17a267" />
        <path d="M60 48l38 54q-38 12-76 0z" fill="#1fb576" />
        <path d="M60 22l28 42q-28 10-56 0z" fill="#2bc886" />
        <path d="M60 2l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffc928" />
      </g>
      {LIGHTS.map(({ x, y, color }, i) => (
        <circle
          key={`${x}-${y}`}
          className={i % 2 ? 'bulb bulb-late' : 'bulb'}
          cx={x}
          cy={y}
          r="5"
          fill={color}
          stroke="#5a3e36"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
