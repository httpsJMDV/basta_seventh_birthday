function PartyHat() {
  return (
    <>
      <path d="M52 27L72 4l16 24q-18 8-36-1z" fill="#ffd21f" />
      <path d="M63 18l16-1" stroke="#16c5c0" strokeWidth="5" />
      <circle cx="72" cy="7" r="5" fill="#16c5c0" />
    </>
  );
}

function SantaHat() {
  return (
    <>
      <path d="M46 28Q50 4 76 5q22 2 28 24-12-7-18-5v6z" fill="#e0262f" />
      <circle cx="104" cy="31" r="7" fill="#fff" />
      <path d="M43 25q26-8 48 1 5 9-2 11-22-8-44-1-7-4-2-11z" fill="#fff" />
    </>
  );
}

/** Zuzu, an original baby zebra with a pink mane. The hat is "party" or "santa". */
export default function Zuzu({ size, hat = 'santa' }) {
  return (
    <svg
      className={`zuzu zuzu-${size}`}
      viewBox="0 0 140 180"
      role="img"
      aria-label="A smiling zebra"
    >
      <g stroke="#111" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 128Q24 122 18 100M94 128q22-6 28-28" fill="none" strokeWidth="18" />
        <path
          d="M46 128Q24 122 19 106M94 128q22-6 27-22"
          fill="none"
          stroke="#fff"
          strokeWidth="10"
        />
        <path d="M55 158v12M85 158v12" strokeWidth="20" />
        <path d="M40 138q0-30 30-30t30 30-30 30-30-30z" fill="#fff" />
        <path
          d="M41 130l15 5-14 7zM99 130l-15 5 14 7zM48 155l13-5-5 13zM92 155l-13-5 5 13z"
          fill="#111"
          strokeWidth="1"
        />
        <path d="M34 52Q14 40 20 22q20 2 26 20zM106 52q20-12 14-30-20 2-26 20z" fill="#fff" />
        <path
          d="M33 44q-7-6-7-14 8 3 12 11zM107 44q7-6 7-14-8 3-12 11z"
          fill="#ff4f9a"
          stroke="none"
        />
        <path
          d="M70 34q36 0 36 34 0 14-8 26-6 24-28 24t-28-24q-8-12-8-26 0-34 36-34z"
          fill="#fff"
        />
        <path
          d="M34 62l15 5-14 7zM106 62l-15 5 14 7zM38 84l11 0-7 9zM102 84l-11 0 7 9z"
          fill="#111"
          strokeWidth="1"
        />
        <path
          d="M46 46q-6-14 8-16 2-12 16-9 14-3 16 9 14 2 8 16-8 8-15 2-9 9-18 0-7 6-15-2z"
          fill="#ff4f9a"
        />
        {hat === 'santa' ? <SantaHat /> : <PartyHat />}
      </g>
      <ellipse cx="57" cy="70" rx="6" ry="8" fill="#111" />
      <ellipse cx="83" cy="70" rx="6" ry="8" fill="#111" />
      <circle cx="59" cy="67" r="2.4" fill="#fff" />
      <circle cx="85" cy="67" r="2.4" fill="#fff" />
      <ellipse cx="70" cy="98" rx="21" ry="14" fill="#ffc2dc" stroke="#111" strokeWidth="4" />
      <path d="M61 93v2M79 93v2" stroke="#111" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M62 101q8 7 16 0"
        fill="none"
        stroke="#111"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
