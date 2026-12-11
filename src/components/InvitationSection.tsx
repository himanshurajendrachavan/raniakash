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
      data-section-name="तारीख राखीव ठेवा"
    >
      <LanternPair side="left" mode="single-short" />
      <LanternPair side="right" mode="single-short" />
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
      <div className="section-inner">
        <div className="invitation-grid">
          <div className="mughal-card reveal">
            <img
              src={weddingData.artwork.ganeshEmblem}
              alt="सुवर्ण श्री गणेश"
              width={686}
              height={738}
              decoding="async"
              className="mughal-ganesh"
              referrerPolicy="no-referrer"
            />
            <p className="together-label">आपल्या परिवाराच्या स्नेहपूर्ण उपस्थितीत</p>
            <div className="person-block">
              <h2 className="person-name">
                <ScriptGroomName />
              </h2>
              <p className="person-full-formal">
                {weddingData.couple.groomInvitationName}
              </p>
              <p className="parent-relation">{weddingData.families.groom.relation}</p>
              <p className="parent-names">
                {weddingData.families.groom.father} आणि
                <br />
                {weddingData.families.groom.mother}
              </p>
            </div>
            <div className="ornamental-amp-wrap" aria-hidden="true">
              <span className="ornamental-amp">व</span>
            </div>
            <div className="person-block">
              <h2 className="person-name">{weddingData.couple.brideShort}</h2>
              <p className="person-full-formal">
                {weddingData.couple.brideInvitationName}
              </p>
              <p className="parent-relation">{weddingData.families.bride.relation}</p>
              <p className="parent-names">
                {weddingData.families.bride.father} आणि
                <br />
                {weddingData.families.bride.mother}
              </p>
            </div>
            <p className="blessing-quote">
              “वडिलधाऱ्यांच्या आणि परिवाराच्या शुभाशीर्वादाने, प्रेम, आपुलकी आणि
              सहजीवनाच्या या नव्या मंगल पर्वात सहभागी होण्यासाठी आपणास सस्नेह आग्रहाचे
              निमंत्रण.”
            </p>
          </div>
          <div className="reveal">
            <div className="portrait-frame-outer">
              <div className="portrait-frame-inner">
                {weddingData.portraits.invitationPortraitUrl ? (
                  <img
                    src={weddingData.portraits.invitationPortraitUrl}
                    alt="पारंपरिक विवाह वेशभूषेत आकाश आणि राणी यांचे सुंदर छायाचित्र"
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
                      वर-वधू छायाचित्र
                    </p>
                    <p
                      className="font-serif"
                      style={{
                        fontSize: '1.1rem',
                        fontStyle: 'italic',
                        color: 'var(--ink-soft)',
                      }}
                    >
                      आकाश आणि राणी यांच्या छायाचित्रासाठी राखीव स्थान
                    </p>
                  </div>
                )}
              </div>
              <img
                src={weddingData.artwork.floralCorner}
                alt=""
                width={838}
                height={838}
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
