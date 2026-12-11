import { memo } from 'react';
import { weddingData } from '../data/weddingData';
import { MonogramEmblem } from './MonogramEmblem';
import { OrnamentDivider } from './OrnamentDivider';

export const ClosingSection = memo(function ClosingSection() {
  return (
    <section id="closing" className="closing-section" data-section-name="">
      <img
        src={weddingData.artwork.closingBackdrop}
        alt="फुलांनी सजलेल्या पारंपरिक विवाह मंडपाचे दृश्य"
        width={1200}
        height={896}
        className="closing-bg-img"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
      />
      <div className="closing-overlay" />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        loading="lazy"
        decoding="async"
        className="corner-rose tl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        loading="lazy"
        decoding="async"
        className="corner-rose tr"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        loading="lazy"
        decoding="async"
        className="corner-rose bl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={838}
        height={838}
        loading="lazy"
        decoding="async"
        className="corner-rose br"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="closing-panel reveal">
        <MonogramEmblem className="closing-monogram" />
        <div className="closing-portrait-mini">
          {weddingData.portraits.closingPortraitUrl ? (
            <img
              src={weddingData.portraits.closingPortraitUrl}
              alt="आकाश आणि राणी"
              width={1086}
              height={1448}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="closing-portrait-placeholder">
              <p
                className="font-script gold-solid"
                style={{ fontSize: '2.1rem', lineHeight: 1.1 }}
              >
                आ व रा
              </p>
              <p
                className="font-sans"
                style={{
                  fontSize: '0.56rem',
                  letterSpacing: '0.04em',
                  color: 'var(--ink-soft)',
                  marginTop: '8px',
                }}
              >
                वर-वधू छायाचित्र
              </p>
            </div>
          )}
        </div>
        <h2 className="closing-heading">
          आपल्या मंगलमय उपस्थितीची आम्ही आतुरतेने वाट पाहत आहोत!
        </h2>
        <p className="closing-note">
          “आमच्या या आनंदाच्या आणि मंगलमय दिवशी आपली स्नेहपूर्ण उपस्थिती
          आमच्यासाठी अत्यंत मोलाची आहे.”
        </p>
        <OrnamentDivider />
        <p className="closing-love">स्नेहाने,</p>
        <p className="closing-family">{weddingData.couple.displayTitle}</p>
        <p className="closing-hashtag">
          {weddingData.families.closingFamilies} · {weddingData.date.display}
        </p>
        <svg
          width="160"
          height="22"
          viewBox="0 0 160 22"
          fill="none"
          style={{ margin: '0 auto 24px' }}
          aria-hidden="true"
        >
          <path
            d="M8 11 C32 2 52 20 80 11 C108 2 128 20 152 11"
            stroke="#C49A52"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8 11 C32 20 52 2 80 11 C108 20 128 2 152 11"
            stroke="#A77A37"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="80" cy="11" r="3.5" fill="#C49A52" />
        </svg>
        <div>
          <button
            id="back-to-top-btn"
            className="btn-gold"
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
            <span>सुरुवातीला परत जा</span>
          </button>
        </div>
      </div>
    </section>
  );
});
