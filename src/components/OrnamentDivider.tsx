import { memo, type CSSProperties } from 'react';

interface OrnamentDividerProps {
  style?: CSSProperties;
  className?: string;
}

export const OrnamentDivider = memo(function OrnamentDivider({
  style,
  className = '',
}: OrnamentDividerProps) {
  return (
    <div
      className={`ornament-divider ${className}`}
      style={style}
      aria-hidden="true"
    >
      <span className="ornament-diamond" />
    </div>
  );
});
