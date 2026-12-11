import { memo } from 'react';
import { weddingData } from '../data/weddingData';

export const ScriptCoupleTitle = memo(function ScriptCoupleTitle() {
  return <>{weddingData.couple.displayTitle}</>;
});

export const ScriptGroomName = memo(function ScriptGroomName() {
  return <>{weddingData.couple.groomShort}</>;
});
