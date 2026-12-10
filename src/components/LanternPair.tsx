import { memo } from 'react';

interface LanternPairProps {
  side: 'left' | 'right';
  mode?: 'double' | 'single-short';
}

export const LanternPair = memo(function LanternPair({
  side,
  mode = 'double',
}: LanternPairProps) {
  const gradId = `lg-${side}-${mode}`;
  const glowId = `glow-${side}-${mode}`;

  return (
    <div className={`lantern-pair ${side}`} aria-hidden="true">
      {mode === 'double' && (
        <svg
          className="lantern-svg long"
          viewBox="0 0 56 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6DE9F" />
              <stop offset="50%" stopColor="#C49A52" />
              <stop offset="100%" stopColor="#8C6223" />
            </linearGradient>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF4C6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E7B353" stopOpacity="0.15" />
            </radialGradient>
          </defs>
          <line
            x1="28"
            y1="0"
            x2="28"
            y2="74"
            stroke="#B8893D"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          <circle cx="28" cy="78" r="5" fill={`url(#${gradId})`} />
          <path d="M16 90 Q28 78 40 90 Z" fill={`url(#${gradId})`} />
          <rect
            x="14"
            y="90"
            width="28"
            height="44"
            rx="5"
            fill={`url(#${glowId})`}
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
          />
          <path
            d="M20 90 L20 134 M28 90 L28 134 M36 90 L36 134"
            stroke="#C49A52"
            strokeWidth="1.1"
          />
          <path
            d="M14 104 Q28 96 42 104"
            stroke="#C49A52"
            strokeWidth="1.1"
            fill="none"
          />
          <path d="M16 134 L40 134 L34 146 L22 146 Z" fill={`url(#${gradId})`} />
          <circle cx="28" cy="151" r="3.5" fill="#A77A37" />
        </svg>
      )}
      <svg
        className="lantern-svg short"
        viewBox="0 0 56 125"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {mode === 'single-short' && (
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6DE9F" />
              <stop offset="50%" stopColor="#C49A52" />
              <stop offset="100%" stopColor="#8C6223" />
            </linearGradient>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF4C6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E7B353" stopOpacity="0.15" />
            </radialGradient>
          </defs>
        )}
        <line
          x1="28"
          y1="0"
          x2="28"
          y2="38"
          stroke="#B8893D"
          strokeWidth="1.6"
          strokeDasharray="4 3"
        />
        <circle cx="28" cy="42" r="4.5" fill={`url(#${gradId})`} />
        <path d="M18 52 Q28 42 38 52 Z" fill={`url(#${gradId})`} />
        <rect
          x="16"
          y="52"
          width="24"
          height="36"
          rx="4"
          fill={`url(#${glowId})`}
          stroke={`url(#${gradId})`}
          strokeWidth="2"
        />
        <path
          d="M22 52 L22 88 M28 52 L28 88 M34 52 L34 88"
          stroke="#C49A52"
          strokeWidth="1"
        />
        <path d="M18 88 L38 88 L33 98 L23 98 Z" fill={`url(#${gradId})`} />
        <circle cx="28" cy="103" r="3" fill="#A77A37" />
      </svg>
    </div>
  );
});
