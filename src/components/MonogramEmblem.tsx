import { memo } from 'react';

interface MonogramEmblemProps {
  className?: string;
}

export const MonogramEmblem = memo(function MonogramEmblem({
  className = '',
}: MonogramEmblemProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Akash and Rani Wedding Monogram"
    >
      <defs>
        <linearGradient
          id="arGoldGrad"
          x1="20"
          y1="20"
          x2="200"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8F6321" />
          <stop offset="38%" stopColor="#D4AC63" />
          <stop offset="68%" stopColor="#9E702B" />
          <stop offset="100%" stopColor="#DFC084" />
        </linearGradient>
        <radialGradient id="arSoftGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#FFF3E4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#DFC084" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="88" fill="url(#arSoftGlow)" />
      <circle cx="110" cy="110" r="84" stroke="url(#arGoldGrad)" strokeWidth="1.4" />
      <circle
        cx="110"
        cy="110"
        r="76"
        stroke="#C49A52"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        opacity="0.85"
      />
      <circle
        cx="110"
        cy="110"
        r="68"
        stroke="url(#arGoldGrad)"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path
        d="M110 14 C115 24 115 32 110 37 C105 32 105 24 110 14 Z"
        fill="#DFC084"
        stroke="#A77A37"
        strokeWidth="1"
      />
      <path
        d="M96 24 C103 26 107 30 110 37 C101 35 97 30 96 24 Z"
        fill="#F5DDD9"
        stroke="#C49A52"
        strokeWidth="0.9"
      />
      <path
        d="M124 24 C117 26 113 30 110 37 C119 35 123 30 124 24 Z"
        fill="#F5DDD9"
        stroke="#C49A52"
        strokeWidth="0.9"
      />
      <g opacity="0.9">
        <path
          d="M36 74 C27 86 25 104 28 122 C33 142 46 160 66 174"
          stroke="#A4B49A"
          strokeWidth="1.3"
          fill="none"
        />
        <ellipse
          cx="32"
          cy="86"
          rx="5.5"
          ry="10"
          transform="rotate(-28 32 86)"
          fill="#A4B49A"
          opacity="0.72"
        />
        <ellipse
          cx="26"
          cy="108"
          rx="5.5"
          ry="10"
          transform="rotate(-8 26 108)"
          fill="#C49A52"
          opacity="0.58"
        />
        <ellipse
          cx="32"
          cy="131"
          rx="5.5"
          ry="10"
          transform="rotate(18 32 131)"
          fill="#A4B49A"
          opacity="0.72"
        />
        <ellipse
          cx="45"
          cy="152"
          rx="5.5"
          ry="10"
          transform="rotate(38 45 152)"
          fill="#C49A52"
          opacity="0.58"
        />
      </g>
      <g opacity="0.9">
        <path
          d="M184 74 C193 86 195 104 192 122 C187 142 174 160 154 174"
          stroke="#A4B49A"
          strokeWidth="1.3"
          fill="none"
        />
        <ellipse
          cx="188"
          cy="86"
          rx="5.5"
          ry="10"
          transform="rotate(28 188 86)"
          fill="#A4B49A"
          opacity="0.72"
        />
        <ellipse
          cx="194"
          cy="108"
          rx="5.5"
          ry="10"
          transform="rotate(8 194 108)"
          fill="#C49A52"
          opacity="0.58"
        />
        <ellipse
          cx="188"
          cy="131"
          rx="5.5"
          ry="10"
          transform="rotate(-18 188 131)"
          fill="#A4B49A"
          opacity="0.72"
        />
        <ellipse
          cx="175"
          cy="152"
          rx="5.5"
          ry="10"
          transform="rotate(-38 175 152)"
          fill="#C49A52"
          opacity="0.58"
        />
      </g>
      <circle
        cx="92"
        cy="186"
        r="8"
        fill="#E8B9B7"
        stroke="#C49A52"
        strokeWidth="1"
      />
      <circle
        cx="128"
        cy="186"
        r="8"
        fill="#E8B9B7"
        stroke="#C49A52"
        strokeWidth="1"
      />
      <circle
        cx="110"
        cy="190"
        r="10.5"
        fill="#F5DDD9"
        stroke="#A77A37"
        strokeWidth="1.1"
      />
      <circle cx="110" cy="190" r="4" fill="#6E1F2F" opacity="0.82" />
      <text
        x="68"
        y="128"
        textAnchor="middle"
        fill="url(#arGoldGrad)"
        style={{ fontFamily: "'Great Vibes', Georgia, cursive", fontSize: '58px' }}
      >
        A
      </text>
      <text
        x="110"
        y="122"
        textAnchor="middle"
        fill="#6E1F2F"
        style={{ fontFamily: "'Great Vibes', Georgia, cursive", fontSize: '34px' }}
      >
        &amp;
      </text>
      <text
        x="151"
        y="128"
        textAnchor="middle"
        fill="url(#arGoldGrad)"
        style={{ fontFamily: "'Great Vibes', Georgia, cursive", fontSize: '58px' }}
      >
        R
      </text>
    </svg>
  );
});
