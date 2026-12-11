import { memo } from 'react';
import { weddingData } from '../data/weddingData';
import { LanternPair } from './LanternPair';
import { MonogramEmblem } from './MonogramEmblem';
import { ScriptGroomName } from './ScriptCoupleText';

export const InvitationSection = memo(function InvitationSection() {
  return (
    <section
      id="invitation"
      className="invite-section invitation-section mandala-bg"
      data-section-name="Save the Date"
    >
      <LanternPair side="left" mode="single-short" />
      <LanternPair side="right" mode="single-short" />
      <img
        src={weddingData.artwork.floralCorner}
        alt=""
        width={1024}
        height={1024}
        loading="lazy"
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
        loading="lazy"
        decoding="async"
        className="corner-rose br"
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="section-inner">
        <div className="invitation-grid">
          <div className="mughal-card reveal">
            <img
              src={weddingData.artwork.ganeshEmblem}
              alt="Golden Ganesh Ji"
              width={1024}
              height={1024}
              decoding="async"
              className="mughal-ganesh"
              referrerPolicy="no-referrer"
            />
            <p className="together-label">Together with Their Families</p>
            <div className="person-block">
              <h2 className="person-name">
                <ScriptGroomName />
              </h2>
              <p className="person-full-formal">
                {weddingData.couple.groomInvitationName}
              </p>
              <p className="parent-relation">{weddingData.families.groom.relation}</p>
              <p className="parent-names">
                {weddingData.families.groom.father} &amp;
                <br />
                {weddingData.families.groom.mother}
              </p>
            </div>
            <div className="ornamental-amp-wrap" aria-hidden="true">
              <span className="ornamental-amp">&amp;</span>
            </div>
            <div className="person-block">
              <h2 className="person-name">{weddingData.couple.brideShort}</h2>
              <p className="person-full-formal">
                {weddingData.couple.brideInvitationName}
              </p>
              <p className="parent-relation">{weddingData.families.bride.relation}</p>
              <p className="parent-names">
                {weddingData.families.bride.father} &amp;
                <br />
                {weddingData.families.bride.mother}
              </p>
            </div>
            <p className="blessing-quote">
              “With the blessings of our families, we joyfully invite you to join us as
              we begin a beautiful new chapter of love, togetherness and forever.”
            </p>
          </div>
          <div className="reveal">
            <div className="portrait-frame-outer">
              <div className="portrait-frame-inner">
                {weddingData.portraits.invitationPortraitUrl ? (
                  <img
                    src={weddingData.portraits.invitationPortraitUrl}
                    alt="Illustrated wedding portrait of Akash and Rani in traditional wedding attire"
                    width={1086}
                    height={1448}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="portrait-placeholder">
                    <MonogramEmblem className="w-36 h-36 mb-3" />
                    <p
                      className="font-display"
                      style={{
                        fontSize: '0.78rem',
                        letterSpacing: '0.18em',
                        color: 'var(--wine)',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      Couple Portrait Placeholder
                    </p>
                    <p
                      className="font-serif"
                      style={{
                        fontSize: '1.1rem',
                        fontStyle: 'italic',
                        color: 'var(--ink-soft)',
                      }}
                    >
                      Reserved for an official photograph of Akash &amp; Rani
                    </p>
                  </div>
                )}
              </div>
              <img
                src={weddingData.artwork.floralCorner}
                alt=""
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="portrait-floral-accent"
                aria-hidden="true"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
