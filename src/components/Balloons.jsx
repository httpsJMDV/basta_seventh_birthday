/** Two balloons and a big gold 7. */
export default function Balloons() {
  return (
    <svg className="balloons" viewBox="0 0 130 150" aria-hidden="true">
      <path
        d="M26 74Q36 116 64 148M66 86q4 32-2 62M106 70q-4 46-42 78"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
      />
      <g stroke="#5a3e36" strokeWidth="3.4" strokeLinejoin="round">
        <path d="M26 72l-6 8h12z" fill="#ff8fbd" />
        <ellipse cx="26" cy="48" rx="20" ry="25" fill="#ff8fbd" />
        <path d="M106 68l-6 8h12z" fill="#e0262f" />
        <ellipse cx="106" cy="44" rx="20" ry="25" fill="#e0262f" />
        <path
          d="M44 6h42q8 0 8 8 0 5-3 10L70 82q-3 7-10 5-8-3-5-11l19-46H46q-9 0-9-12t7-12z"
          fill="#ffc928"
        />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.85">
        <path d="M15 44q1-9 8-13M95 40q1-9 8-13M47 15h24" />
      </g>
    </svg>
  );
}
