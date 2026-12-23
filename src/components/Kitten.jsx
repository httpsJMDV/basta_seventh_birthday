const LINE = '#5a3e36';
const FUR = '#fffaf2';
const HEAD =
  'M26 62L24 27Q25 20 31 24L52 38Q68 33 84 38L105 24Q111 20 112 27L110 62Q121 84 105 98Q91 108 68 108Q45 108 31 98Q15 84 26 62z';
const BODY = 'M42 98Q25 128 30 152Q34 170 68 170Q102 170 106 152Q111 128 94 98z';
const WAVING_ARM = 'M42 124Q24 118 17 98';
const TAIL = 'M102 158Q134 158 131 132Q130 123 135 116';

function PartyHat() {
  return (
    <g transform="translate(-2 11)">
      <path d="M52 27L72 4l16 24q-18 8-36-1z" fill="#ffd166" />
      <path d="M63 18l16-1" stroke="#ff8fb3" strokeWidth="5" />
      <circle cx="72" cy="7" r="5" fill="#ff8fb3" />
    </g>
  );
}

function SantaHat() {
  return (
    <g transform="translate(-3 10)">
      <path d="M46 28Q50 4 76 5q22 2 28 24-12-7-18-5v6z" fill="#e4574f" />
      <circle cx="104" cy="31" r="7" fill="#fff" />
      <path d="M43 25q26-8 48 1 5 9-2 11-22-8-44-1-7-4-2-11z" fill="#fff" />
    </g>
  );
}

function Eye({ x }) {
  return (
    <>
      <ellipse cx={x} cy="75" rx="6" ry="7" fill="#4a332d" />
      <circle cx={x + 2} cy="72" r="2.4" fill="#fff" />
      <circle cx={x - 2} cy="78" r="1.2" fill="#fff" />
    </>
  );
}

/** An original calico kitten with a Christmas scarf. The hat is "party" or "santa". */
export default function Kitten({ size, hat = 'santa', isTalking = false }) {
  return (
    <svg
      className={`kitten kitten-${size}`}
      viewBox="0 0 146 182"
      role="img"
      aria-label="A smiling kitten"
    >
      <clipPath id="kitten-head">
        <path d={HEAD} />
      </clipPath>
      <clipPath id="kitten-body">
        <path d={BODY} />
      </clipPath>

      <g strokeLinejoin="round" strokeLinecap="round">
        {/* White edge, like a sticker, so the kitten stands out on photos */}
        <g fill="none" stroke="#fff">
          <path d={`${HEAD}${BODY}`} strokeWidth="11" />
          <path d={WAVING_ARM} strokeWidth="27" />
          <path d={TAIL} strokeWidth="23" />
        </g>

        <path d={TAIL} fill="none" stroke={LINE} strokeWidth="16" />
        <path d={TAIL} fill="none" stroke="#f6bf82" strokeWidth="10" />

        <path d={BODY} fill={FUR} />
        <ellipse cx="103" cy="134" rx="17" ry="21" fill="#c99a7c" clipPath="url(#kitten-body)" />
        <path d={BODY} fill="none" stroke={LINE} strokeWidth="3.2" />
        <path
          d="M50 158q-14-2-13 6 1 6 15 6 10 0 10-6M66 164q1 6 10 6t10-6v-20"
          fill={FUR}
          stroke={LINE}
          strokeWidth="3.2"
        />

        <path d={WAVING_ARM} fill="none" stroke={LINE} strokeWidth="20" />
        <path d={WAVING_ARM} fill="none" stroke={FUR} strokeWidth="13.5" />
        <path d="M13 95l1 5M19 93l1 5" stroke="#f3a9a4" strokeWidth="2.5" />

        <path d={HEAD} fill={FUR} />
        <ellipse cx="102" cy="34" rx="29" ry="25" fill="#f6bf82" clipPath="url(#kitten-head)" />
        <path d="M31 46l-1-13 12 9zM105 46l1-13-12 9z" fill="#ffb3b8" />
        <path d={HEAD} fill="none" stroke={LINE} strokeWidth="3.2" />

        <ellipse cx="36" cy="88" rx="8" ry="5" fill="#ffbdbb" />
        <ellipse cx="100" cy="88" rx="8" ry="5" fill="#ffbdbb" />
        <Eye x={49} />
        <Eye x={87} />
        <path d="M65.5 82h5l-2.5 2.5z" fill={LINE} stroke={LINE} strokeWidth="2" />
        <path
          d="M59 87q4.5 6 9 0 4.5 6 9 0M20 80l-9-2M21 88l-8 3M116 80l9-2M115 88l8 3"
          fill="none"
          stroke={LINE}
          strokeWidth="2.5"
        />

        {isTalking && (
          <g className="mouth">
            <path
              d="M60 87q8 4 16 0 1 13-8 13t-8-13z"
              fill="#a8434a"
              stroke={LINE}
              strokeWidth="2.5"
            />
            <path d="M64 97q4-4 8 0-4 4-8 0z" fill="#ff9fa8" />
          </g>
        )}

        {/* Scarf */}
        <g stroke={LINE} strokeWidth="3">
          <path d="M42 102q26 11 52 0l3 11q-29 13-58 0z" fill="#e4574f" />
          <path d="M76 112l14-3 4 22-14 3z" fill="#e4574f" />
        </g>
        <path d="M55 108l-2 8M69 110v9M84 107l2 7M80 124l12-2.5" stroke="#fff" strokeWidth="4" />

        <path
          d="M135 102l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"
          transform="translate(-3 2)"
          fill="#ffd166"
          stroke={LINE}
          strokeWidth="2.5"
        />
        <g stroke={LINE} strokeWidth="3.2">
          {hat === 'santa' ? <SantaHat /> : <PartyHat />}
        </g>
      </g>
    </svg>
  );
}
