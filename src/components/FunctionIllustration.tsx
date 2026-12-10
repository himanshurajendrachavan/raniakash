import { memo } from 'react';

interface FunctionIllustrationProps {
  variant: 'mehendi' | 'haldi' | 'wedding';
}

export const FunctionIllustration = memo(function FunctionIllustration({
  variant,
}: FunctionIllustrationProps) {
  if (variant === 'mehendi') {
    return (
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="mehendiGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#F4F6EE" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#DFC084" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="90" r="76" fill="url(#mehendiGlow)" />
        <circle cx="90" cy="90" r="70" stroke="#C49A52" strokeWidth="1.2" />
        <circle
          cx="90"
          cy="90"
          r="63"
          stroke="#6E8A63"
          strokeWidth="1"
          strokeDasharray="2.5 4.5"
          opacity="0.82"
        />
        <circle
          cx="90"
          cy="90"
          r="55"
          stroke="#DFC084"
          strokeWidth="0.9"
          opacity="0.75"
        />
        <circle cx="90" cy="20" r="2.6" fill="#6E8A63" />
        <circle cx="90" cy="160" r="2.6" fill="#6E8A63" />
        <circle cx="20" cy="90" r="2.6" fill="#C49A52" />
        <circle cx="160" cy="90" r="2.6" fill="#C49A52" />
        <circle cx="40.5" cy="40.5" r="2.2" fill="#8EA684" />
        <circle cx="139.5" cy="40.5" r="2.2" fill="#8EA684" />
        <circle cx="40.5" cy="139.5" r="2.2" fill="#8EA684" />
        <circle cx="139.5" cy="139.5" r="2.2" fill="#8EA684" />
        <path
          d="M52 114 C44 96 47 72 64 56"
          stroke="#5C7A52"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M128 114 C136 96 133 72 116 56"
          stroke="#5C7A52"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <ellipse
          cx="48"
          cy="96"
          rx="4.5"
          ry="9"
          transform="rotate(-24 48 96)"
          fill="#8CA382"
          opacity="0.78"
        />
        <ellipse
          cx="52"
          cy="74"
          rx="4.2"
          ry="8.5"
          transform="rotate(14 52 74)"
          fill="#C49A52"
          opacity="0.52"
        />
        <ellipse
          cx="132"
          cy="96"
          rx="4.5"
          ry="9"
          transform="rotate(24 132 96)"
          fill="#8CA382"
          opacity="0.78"
        />
        <ellipse
          cx="128"
          cy="74"
          rx="4.2"
          ry="8.5"
          transform="rotate(-14 128 74)"
          fill="#C49A52"
          opacity="0.52"
        />
        <path
          d="M90 42 C108 56 118 76 114 98 C110 118 100 130 90 136 C80 130 70 118 66 98 C62 76 72 56 90 42 Z"
          fill="#FFF9EF"
          stroke="#5C7A52"
          strokeWidth="1.5"
        />
        <path
          d="M90 52 C102 63 108 78 105 95 C102 110 96 120 90 125 C84 120 78 110 75 95 C72 78 78 63 90 52 Z"
          fill="#EDF2E8"
          stroke="#C49A52"
          strokeWidth="1.15"
        />
        <path
          d="M90 65 C96 76 96 88 90 96 C84 88 84 76 90 65 Z"
          fill="#6E8A63"
          opacity="0.88"
        />
        <path
          d="M74 84 C82 82 87 87 90 96 C81 95 76 90 74 84 Z"
          fill="#DFC084"
          stroke="#A77A37"
          strokeWidth="0.9"
        />
        <path
          d="M106 84 C98 82 93 87 90 96 C99 95 104 90 106 84 Z"
          fill="#DFC084"
          stroke="#A77A37"
          strokeWidth="0.9"
        />
        <circle cx="90" cy="108" r="5" fill="#C49A52" />
        <circle cx="90" cy="108" r="2.2" fill="#FFFDF8" />
        <circle cx="80" cy="112" r="2" fill="#5C7A52" />
        <circle cx="100" cy="112" r="2" fill="#5C7A52" />
      </svg>
    );
  }

  if (variant === 'haldi') {
    return (
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="haldiGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF6" stopOpacity="0.96" />
            <stop offset="70%" stopColor="#FDF3D7" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#E6BA56" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="brassUrli"
            x1="50"
            y1="95"
            x2="130"
            y2="140"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F0D082" />
            <stop offset="50%" stopColor="#C89535" />
            <stop offset="100%" stopColor="#946820" />
          </linearGradient>
        </defs>
        <circle cx="90" cy="90" r="76" fill="url(#haldiGlow)" />
        <circle cx="90" cy="90" r="70" stroke="#C89535" strokeWidth="1.2" />
        <circle
          cx="90"
          cy="90"
          r="63"
          stroke="#E0A938"
          strokeWidth="1"
          strokeDasharray="3 4"
          opacity="0.85"
        />
        <circle
          cx="90"
          cy="90"
          r="55"
          stroke="#DFC084"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <path
          d="M90 30 V40 M72 35 L76 44 M108 35 L104 44 M56 47 L63 54 M124 47 L117 54"
          stroke="#D49E32"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M46 96 C54 84 68 86 74 96 C64 102 53 102 46 96 Z"
          fill="#8EA378"
          stroke="#687D55"
          strokeWidth="0.9"
        />
        <path
          d="M134 96 C126 84 112 86 106 96 C116 102 127 102 134 96 Z"
          fill="#8EA378"
          stroke="#687D55"
          strokeWidth="0.9"
        />
        <circle
          cx="67"
          cy="83"
          r="14"
          fill="#F2C85B"
          stroke="#C88B22"
          strokeWidth="1.1"
          strokeDasharray="3 2"
        />
        <circle cx="67" cy="83" r="8.5" fill="#E3A52E" />
        <circle cx="67" cy="83" r="3.5" fill="#FFF7DE" />
        <circle
          cx="113"
          cy="83"
          r="14"
          fill="#F2C85B"
          stroke="#C88B22"
          strokeWidth="1.1"
          strokeDasharray="3 2"
        />
        <circle cx="113" cy="83" r="8.5" fill="#E3A52E" />
        <circle cx="113" cy="83" r="3.5" fill="#FFF7DE" />
        <circle
          cx="90"
          cy="70"
          r="19"
          fill="#F6D16C"
          stroke="#C4861C"
          strokeWidth="1.25"
          strokeDasharray="3.5 2"
        />
        <circle
          cx="90"
          cy="70"
          r="12.5"
          fill="#E09F24"
          stroke="#B67714"
          strokeWidth="0.9"
        />
        <circle cx="90" cy="70" r="6" fill="#F9DF8B" />
        <circle cx="90" cy="70" r="2.4" fill="#A76B14" />
        <path
          d="M52 97 H128 C126 118 112 132 90 132 C68 132 54 118 52 97 Z"
          fill="url(#brassUrli)"
          stroke="#8E621D"
          strokeWidth="1.3"
        />
        <rect
          x="48"
          y="93"
          width="84"
          height="6"
          rx="3"
          fill="#F3D68D"
          stroke="#A77A37"
          strokeWidth="1.1"
        />
        <path
          d="M62 110 Q90 119 118 110"
          stroke="#FFF4D1"
          strokeWidth="1.2"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M76 132 L72 141 H108 L104 132 Z"
          fill="#C49A52"
          stroke="#8E621D"
          strokeWidth="1.1"
        />
        <circle cx="90" cy="113" r="2.6" fill="#FFF7DE" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="weddingGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.96" />
          <stop offset="72%" stopColor="#FAF0E4" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#DFC084" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="royalGoldArch"
          x1="40"
          y1="32"
          x2="140"
          y2="144"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9E702B" />
          <stop offset="48%" stopColor="#DFC084" />
          <stop offset="100%" stopColor="#A77A37" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="76" fill="url(#weddingGlow)" />
      <circle
        cx="90"
        cy="90"
        r="70"
        stroke="url(#royalGoldArch)"
        strokeWidth="1.3"
      />
      <circle
        cx="90"
        cy="90"
        r="63"
        stroke="#C49A52"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        opacity="0.82"
      />
      <path
        d="M48 134 V82 Q66 64 90 48 Q114 64 132 82 V134 Z"
        fill="#FFFBF3"
        stroke="url(#royalGoldArch)"
        strokeWidth="1.7"
      />
      <path
        d="M56 134 V86 Q72 71 90 58 Q108 71 124 86 V134"
        stroke="#DFC084"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M90 30 C94 38 94 44 90 48 C86 44 86 38 90 30 Z"
        fill="#DFC084"
        stroke="#A77A37"
        strokeWidth="1"
      />
      <path
        d="M78 39 C84 40 87 43 90 48 C83 47 79 44 78 39 Z"
        fill="#F5DDD9"
        stroke="#C49A52"
        strokeWidth="0.9"
      />
      <path
        d="M102 39 C96 40 93 43 90 48 C97 47 101 44 102 39 Z"
        fill="#F5DDD9"
        stroke="#C49A52"
        strokeWidth="0.9"
      />
      <path
        d="M52 84 Q71 95 90 83 Q109 95 128 84"
        stroke="#6E1F2F"
        strokeWidth="1.6"
        fill="none"
        opacity="0.85"
      />
      <circle
        cx="78"
        cy="107"
        r="19"
        stroke="#E8B9B7"
        strokeWidth="5.5"
        strokeDasharray="5 3.5"
      />
      <circle
        cx="78"
        cy="107"
        r="19"
        stroke="#6E1F2F"
        strokeWidth="1.8"
        strokeDasharray="2 6.5"
      />
      <circle
        cx="102"
        cy="107"
        r="19"
        stroke="#DFC084"
        strokeWidth="5.5"
        strokeDasharray="5 3.5"
      />
      <circle
        cx="102"
        cy="107"
        r="19"
        stroke="#8FA382"
        strokeWidth="1.8"
        strokeDasharray="2 6.5"
      />
      <circle
        cx="90"
        cy="107"
        r="6.5"
        fill="#FFF9EF"
        stroke="#A77A37"
        strokeWidth="1.2"
      />
      <path d="M90 103 L93 107 L90 111 L87 107 Z" fill="#6E1F2F" />
      <rect
        x="40"
        y="134"
        width="100"
        height="7"
        rx="3.5"
        fill="url(#royalGoldArch)"
      />
    </svg>
  );
});
