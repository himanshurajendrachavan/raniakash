import { memo } from 'react';
import { weddingData } from '../data/weddingData';

function renderWithCapitalA(text: string) {
  if (text.startsWith('A')) {
    return (
      <>
        <span className="script-cap-a">A</span>
        {text.slice(1)}
      </>
    );
  }
  return text;
}

export const ScriptCoupleTitle = memo(function ScriptCoupleTitle() {
  return <>{renderWithCapitalA(weddingData.couple.displayTitle)}</>;
});

export const ScriptGroomName = memo(function ScriptGroomName() {
  return <>{renderWithCapitalA(weddingData.couple.groomShort)}</>;
});
