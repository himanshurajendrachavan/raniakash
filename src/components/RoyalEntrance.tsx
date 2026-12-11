import { memo, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { OrnamentDivider } from './OrnamentDivider';
import { ScriptCoupleTitle } from './ScriptCoupleText';

interface RoyalEntranceProps {
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

export const RoyalEntrance = memo(function RoyalEntrance({
  onOpenStart,
  onOpenComplete,
}: RoyalEntranceProps) {
  const [opening, setOpening] = useState(false);
  const [entered, setEntered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (opening || entered) return;
    setOpening(true);
    onOpenStart();

    // Doors swing slowly over 2.35s ease-in-out; begin smooth fade-out at 1.8s
    const fadeTimer = window.setTimeout(() => {
      setEntered(true);
    }, 1800);

    // Unlock scroll & reveal interactive controls once dissolve finishes
    const completeTimer = window.setTimeout(() => {
      onOpenComplete();
    }, 2750);

    // Unmount entrance overlay from DOM after transition completes to free GPU layers
    const unmountTimer = window.setTimeout(() => {
      setDismissed(true);
    }, 2950);

    timersRef.current.push(fadeTimer, completeTimer, unmountTimer);
  };

  if (dismissed) {
    return null;
  }

  return (
    <div
      id="royal-entrance"
      className={`royal-entrance mandala-bg${opening ? ' opening' : ''}${entered ? ' entered' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entrance-title"
    >
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        decoding="async"
        fetchPriority="high"
        className="entrance-floral tl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        decoding="async"
        fetchPriority="high"
        className="entrance-floral tr"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        decoding="async"
        fetchPriority="high"
        className="entrance-floral bl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        decoding="async"
        fetchPriority="high"
        className="entrance-floral br"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="archway-stage">
        <div className="arch-pillar-frame">
          <div className="doorway-inner-glow">
            <div className="royal-door left" aria-hidden="true">
              <div className="door-motif-panel">
                <svg width="44" height="64" viewBox="0 0 44 64" fill="none">
                  <path
                    d="M22 6 C30 18 30 30 22 42 C14 30 14 18 22 6 Z"
                    stroke="#C49A52"
                    strokeWidth="1.2"
                    opacity="0.65"
                  />
                  <circle cx="22" cy="48" r="4" fill="#C49A52" opacity="0.55" />
                </svg>
              </div>
              <div className="door-knocker" />
              <div
                className="door-motif-panel"
                style={{ marginTop: 0, height: '30%', borderRadius: '10px' }}
              />
            </div>
            <div className="royal-door right" aria-hidden="true">
              <div className="door-motif-panel">
                <svg width="44" height="64" viewBox="0 0 44 64" fill="none">
                  <path
                    d="M22 6 C30 18 30 30 22 42 C14 30 14 18 22 6 Z"
                    stroke="#C49A52"
                    strokeWidth="1.2"
                    opacity="0.65"
                  />
                  <circle cx="22" cy="48" r="4" fill="#C49A52" opacity="0.55" />
                </svg>
              </div>
              <div className="door-knocker" />
              <div
                className="door-motif-panel"
                style={{ marginTop: 0, height: '30%', borderRadius: '10px' }}
              />
            </div>
          </div>
        </div>
        <div className="entrance-plaque">
          <img
            src={weddingData.artwork.ganeshEmblem}
            alt="श्री गणेशाय नमः"
            width={686}
            height={738}
            decoding="sync"
            fetchPriority="high"
            className="entrance-ganesh"
            referrerPolicy="no-referrer"
          />
          <p className="entrance-mantras">आई-वडिलांच्या आणि परिवाराच्या शुभाशीर्वादाने</p>
          <OrnamentDivider style={{ margin: '10px auto' }} />
          <h2 id="entrance-title" className="entrance-script-names gold-text">
            <ScriptCoupleTitle />
          </h2>
          <p className="entrance-hashtag">शुभमंगल निमंत्रण</p>
          <p className="entrance-sub">
            {weddingData.date.display}
            <br />
            {weddingData.location.venueName}
          </p>
          <button
            id="enter-invite-btn"
            className="btn-gold btn-pulse"
            type="button"
            onClick={handleOpen}
          >
            <span>निमंत्रणपत्रिका उघडा</span>
          </button>
        </div>
      </div>
    </div>
  );
});
