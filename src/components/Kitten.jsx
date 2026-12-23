const FUR = '#2b2a33';
const OUTLINE =
  'M32 60L27 20L58 40Q70 35 82 40L113 20L108 60Q118 78 104 94Q94 104 88 106Q100 122 98 144Q96 172 70 172Q44 172 42 144Q41 122 52 106Q46 104 36 94Q22 78 32 60z';
const WAVING_ARM = 'M48 128Q26 120 20 100';
const RESTING_ARM = 'M92 124q10 8 7 22';
const TAIL = 'M94 160q34 2 30-26-1-8 4-12';

function PartyHat() {
  return (
    <g transform="translate(-1 11)">
      <path d="M52 27L72 4l16 24q-18 8-36-1z" fill="#ffc928" />
      <path d="M63 18l16-1" stroke="#ff4f9a" strokeWidth="5" />
      <circle cx="72" cy="7" r="5" fill="#ff4f9a" />
    </g>
  );
}

function SantaHat() {
  return (
    <g transform="translate(3 12)">
      <path d="M46 28Q50 4 76 5q22 2 28 24-12-7-18-5v6z" fill="#e0262f" />
      <circle cx="104" cy="31" r="7" fill="#fff" />
      <path d="M43 25q26-8 48 1 5 9-2 11-22-8-44-1-7-4-2-11z" fill="#fff" />
    </g>
  );
}

function Eye({ x }) {
  return (
    <>
      <ellipse cx={x} cy="72" rx="10" ry="11" fill="#8be05a" stroke="#111" strokeWidth="2.5" />
      <ellipse cx={x} cy="73" rx="6" ry="8.5" fill="#111" />
      <circle cx={x + 2.5} cy="69" r="3" fill="#fff" />
      <circle cx={x - 2.5} cy="77" r="1.5" fill="#fff" />
    </>
  );
}

/** An original tuxedo kitten with a Christmas scarf. The hat is "party" or "santa". */
export default function Kitten({ size, hat = 'santa' }) {
  return (
    <svg
      className={`kitten kitten-${size}`}
      viewBox="0 0 146 182"
      role="img"
      aria-label="A smiling kitten"
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* White edge, like a sticker, so the dark fur stands out */}
        <g fill="none" stroke="#fff">
          <path d={OUTLINE} strokeWidth="12" />
          <path d={WAVING_ARM} strokeWidth="27" />
          <path d={TAIL} strokeWidth="21" />
        </g>

        <path d={TAIL} fill="none" stroke={FUR} strokeWidth="11" />
        <path d={WAVING_ARM} fill="none" stroke={FUR} strokeWidth="17" />
        <path d={OUTLINE} fill={FUR} />
        <path d="M35 47l-2-16 14 11zM105 47l2-16-14 11z" fill="#ff9fc4" />

        {/* White face, tummy and paws */}
        <path
          d="M70 50q5 12 12 22 16 6 14 18-8 12-26 12T44 90q-2-12 14-18 7-10 12-22z"
          fill="#fff"
        />
        <path d="M70 116q16 0 16 24t-16 24-16-24 16-24z" fill="#fff" />
        <path d="M21 103l-1-3" stroke="#fff" strokeWidth="17" />
        <path d={RESTING_ARM} fill="none" stroke="#111" strokeWidth="17" />
        <path d={RESTING_ARM} fill="none" stroke={FUR} strokeWidth="13" />
        <path d="M99 145v1" stroke="#fff" strokeWidth="13" />
        <g fill="#fff" stroke="#111" strokeWidth="3">
          <ellipse cx="55" cy="169" rx="14" ry="8" />
          <ellipse cx="85" cy="169" rx="14" ry="8" />
        </g>

        <Eye x={50} />
        <Eye x={90} />
        <path d="M65 82h10l-5 6z" fill="#ff6fa5" stroke="#ff6fa5" strokeWidth="2" />
        <path d="M61 90q5 6 9 0 4 6 9 0" fill="none" stroke="#111" strokeWidth="2.5" />
        <path d="M38 88q0 0 1 0M102 88q0 0-1 0" stroke="#ff9fc4" strokeWidth="9" />

        {/* Scarf */}
        <g stroke="#111" strokeWidth="3">
          <path d="M44 103q26 13 52 0l3 11q-29 14-58 0z" fill="#e0262f" />
          <path d="M80 113l14-3 5 25-14 3z" fill="#e0262f" />
        </g>
        <path d="M57 109l-2 9M71 111v10M86 109l2 7M85 124l12-3" stroke="#fff" strokeWidth="4.5" />

        <path
          d="M130 104l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"
          fill="#ffc928"
          stroke="#111"
          strokeWidth="2.5"
        />
        <g stroke="#111" strokeWidth="4">
          {hat === 'santa' ? <SantaHat /> : <PartyHat />}
        </g>
      </g>
    </svg>
  );
}
