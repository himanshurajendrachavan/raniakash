import { memo } from 'react';
import { weddingData } from '../data/weddingData';

interface MonogramEmblemProps {
  className?: string;
}

export const MonogramEmblem = memo(function MonogramEmblem({
  className = '',
}: MonogramEmblemProps) {
  return (
    <img
      src={weddingData.artwork.monogramLogo}
      alt="Akash and Rani floral wedding monogram"
      width={1254}
      height={1254}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className={`monogram-emblem-img ${className}`.trim()}
      referrerPolicy="no-referrer"
    />
  );
});
