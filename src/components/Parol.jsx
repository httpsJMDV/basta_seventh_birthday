/** A parol, the Filipino Christmas star lantern. */
export default function Parol({ side }) {
  return (
    <svg className={`parol parol-${side}`} viewBox="0 0 80 170" aria-hidden="true">
      <path d="M40 0v56" stroke="#e8d6b0" strokeWidth="2.5" />
      <g transform="translate(0 40)" stroke="#5a3e36" strokeWidth="3" strokeLinejoin="round">
        <circle cx="40" cy="48" r="33" fill="#fff" />
        <path d="M40 16l9 20 22 2-16 15 5 22-20-12-20 12 5-22L9 38l22-2z" fill="#e0262f" />
        <path d="M40 34l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill="#ffc928" />
      </g>
      <path
        d="M22 118v34M29 120v40M51 120v40M58 118v34"
        stroke="#ffc928"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
