import { memo } from 'react';
import { weddingData } from '../data/weddingData';
import { LanternPair } from './LanternPair';
import { MonogramEmblem } from './MonogramEmblem';
import { ScriptCoupleTitle } from './ScriptCoupleText';

interface HeroSectionProps {
  onViewInvitation: () => void;
}

export const HeroSection = memo(function HeroSection({
  onViewInvitation,
}: HeroSectionProps) {
  return (
    <section
      id="welcome"
      className="hero-section"
      data-section-name="The Invitation"
    >
      <div className="hero-bg-wrap">
        <img
          src={weddingData.artwork.heroBackdrop}
          alt="Heritage floral wedding archway backdrop"
          width={1376}
          height={768}
          decoding="async"
          fetchPriority="high"
          className="hero-bg-img"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-mandala-tint mandala-bg" />
      <LanternPair side="left" mode="double" />
      <LanternPair side="right" mode="double" />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={1024}
        height={1024}
        decoding="async"
        className="corner-rose tl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={1024}
        height={1024}
        decoding="async"
        className="corner-rose tr"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={1024}
        height={1024}
        decoding="async"
        className="corner-rose bl"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={1024}
        height={1024}
        decoding="async"
        className="corner-rose br"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="hero-panel">
        <p className="hero-mantra">|| Shree Ganeshaya Namah ||</p>
        <MonogramEmblem className="hero-monogram" />
        <p className="hero-kicker">The Wedding Celebration of</p>
        <h1 className="hero-names gold-text">
          <ScriptCoupleTitle />
        </h1>
        <p className="hero-names-formal">{weddingData.couple.formalBanner}</p>
        <div className="hero-date-pill">{weddingData.date.display}</div>
        <div className="hero-cta-wrap">
          <button
            id="open-invitation-btn"
            className="btn-gold hero-cta-btn"
            type="button"
            onClick={onViewInvitation}
          >
            <span>VIEW WEDDING INVITATION</span>
            <svg
              className="hero-cta-arrow"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
      <a
        href="#invitation"
        className="scroll-indicator"
        aria-label="Scroll down to read wedding invitation"
      >
        <span>Scroll Down to Explore</span>
        <svg
          className="scroll-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 7 12 13 18 7" />
          <polyline points="6 13 12 19 18 13" />
        </svg>
      </a>
    </section>
  );
});
