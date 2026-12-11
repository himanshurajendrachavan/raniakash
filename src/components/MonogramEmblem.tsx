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
      alt="आकाश आणि राणी यांचे फुलांचे शुभमंगल बोधचिन्ह"
      width={1136}
      height={1136}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className={`monogram-emblem-img ${className}`.trim()}
      referrerPolicy="no-referrer"
    />
  );
});
