import { memo, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { MonogramEmblem } from './MonogramEmblem';
import { OrnamentDivider } from './OrnamentDivider';
import { ScriptCoupleTitle } from './ScriptCoupleText';

interface SaveTheDateSectionProps {
  onScrollUnrolled: () => void;
  onShowToast: (message: string) => void;
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

function toDevanagariDigits(value: string) {
  return value.replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)] ?? digit);
}

function getCountdown(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: toDevanagariDigits(String(Math.floor(diff / 86400000)).padStart(2, '0')),
    hours: toDevanagariDigits(
      String(Math.floor((diff / 3600000) % 24)).padStart(2, '0')
    ),
    mins: toDevanagariDigits(
      String(Math.floor((diff / 60000) % 60)).padStart(2, '0')
    ),
    secs: toDevanagariDigits(
      String(Math.floor((diff / 1000) % 60)).padStart(2, '0')
    ),
  };
}

const CountdownTimer = memo(function CountdownTimer({
  targetIso,
}: {
  targetIso: string;
}) {
  const [countdown, setCountdown] = useState(() => getCountdown(targetIso));

  useEffect(() => {
    const update = () => {
      if (!document.hidden) {
        setCountdown(getCountdown(targetIso));
      }
    };
    const id = window.setInterval(update, 1000);
    const onVisibility = () => {
      if (!document.hidden) setCountdown(getCountdown(targetIso));
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [targetIso]);

  return (
    <div
      className="countdown-grid"
      aria-live="polite"
      aria-label="आकाश आणि राणी यांच्या शुभविवाहाची उलटगणती"
    >
      <div className="countdown-box">
        <div id="cd-days" className="countdown-num">
          {countdown.days}
        </div>
        <div className="countdown-label">दिवस</div>
      </div>
      <div className="countdown-box">
        <div id="cd-hours" className="countdown-num">
          {countdown.hours}
        </div>
        <div className="countdown-label">तास</div>
      </div>
      <div className="countdown-box">
        <div id="cd-mins" className="countdown-num">
          {countdown.mins}
        </div>
        <div className="countdown-label">मिनिटे</div>
      </div>
      <div className="countdown-box">
        <div id="cd-secs" className="countdown-num">
          {countdown.secs}
        </div>
        <div className="countdown-label">सेकंद</div>
      </div>
    </div>
  );
});

export const SaveTheDateSection = memo(function SaveTheDateSection({
  onScrollUnrolled,
  onShowToast,
}: SaveTheDateSectionProps) {
  const [open, setOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartYRef = useRef<number | null>(null);
  const draggedOpenRef = useRef(false);

  const toggleScroll = (force?: boolean) => {
    setOpen((prev) => {
      const next = typeof force === 'boolean' ? force : !prev;
      if (next && !prev) {
        onScrollUnrolled();
      }
      return next;
    });
  };

  const handleAddToCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//आकाश आणि राणी शुभमंगल निमंत्रण//MR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:akash-rani-wedding-20270211@weddinginvite',
      'DTSTAMP:20261209T120000Z',
      'DTSTART;VALUE=DATE:20270211',
      'DTEND;VALUE=DATE:20270212',
      'SUMMARY:आकाश आणि राणी यांचा शुभविवाह (११ फेब्रुवारी २०२७)',
      `DESCRIPTION:${weddingData.families.closingFamilies} यांच्या शुभाशीर्वादाने, ${weddingData.couple.groomInvitationName} व ${weddingData.couple.brideInvitationName} यांच्या शुभमंगल सोहळ्यास दिनांक ${weddingData.date.display} रोजी आपणास सस्नेह निमंत्रण. मार्गदर्शक नकाशा: ${weddingData.location.mapsUrl}`,
      `LOCATION:${weddingData.location.venueAddress.replace(/,/g, '\\,')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Akash_and_Rani_Wedding_11_Feb_2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onShowToast('विवाहाची तारीख आपल्या कॅलेंडरमध्ये जतन झाली आहे!');
  };

  return (
    <section
      id="save-the-date"
      className="invite-section save-date-section mandala-bg"
      data-section-name="विवाह सोहळे"
    >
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
      <div className="section-inner">
        <div className="section-header reveal">
          <p className="section-eyebrow">शुभ सोहळा</p>
          <h2 className="section-title">तारीख राखीव ठेवा</h2>
          <p className="section-script-sub">मंगल पत्रिका उघडा</p>
          <OrnamentDivider />
        </div>
        <div className="scroll-stage reveal">
          <p
            id="scroll-instruction"
            className="scroll-instruction"
            style={{ opacity: open ? 0.55 : 1 }}
          >
            पत्रिका उघडण्यासाठी खालील सोन्याचा गोंडा ओढा किंवा स्पर्श करा
          </p>
          <div className="scroll-rod" aria-hidden="true" />
          <div
            id="scroll-parchment"
            className={`scroll-parchment-shell${open ? ' open' : ''}`}
          >
            <div className="scroll-closed-preview">
              <p className="font-script gold-solid" style={{ fontSize: '2.15rem' }}>
                <ScriptCoupleTitle /> · {weddingData.date.display}
              </p>
            </div>
            <div className="scroll-content">
              <div className="scroll-inner-border">
                <div className="std-portrait-wrap">
                  {weddingData.portraits.saveTheDatePortraitUrl ? (
                    <img
                      src={weddingData.portraits.saveTheDatePortraitUrl}
                      alt="आकाश आणि राणी"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="std-portrait-placeholder">
                      <MonogramEmblem className="w-24 h-24" />
                    </div>
                  )}
                </div>
                <h3 className="std-script gold-text">तारीख लक्षात ठेवा</h3>
                <p className="std-couple">{weddingData.couple.displayTitle}</p>
                <div className="std-date-box">
                  <span className="std-date-main">
                    {weddingData.date.dayAndDisplay}
                  </span>
                  <div className="std-varmala-block">
                    <span className="std-varmala-label">
                      {weddingData.date.varmalaLabel}
                    </span>
                    <span className="std-varmala-time">
                      {weddingData.date.varmalaTime}
                    </span>
                  </div>
                  <span className="std-meta">
                    स्थळ: {weddingData.location.venueName}
                  </span>
                </div>
                <CountdownTimer targetIso={weddingData.date.isoTarget} />
                <button
                  id="add-calendar-btn"
                  className="btn-gold"
                  type="button"
                  onClick={handleAddToCalendar}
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
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>कॅलेंडरमध्ये जतन करा</span>
                </button>
              </div>
            </div>
          </div>
          <div className="scroll-rod" aria-hidden="true" />
          <button
            id="scroll-tassel"
            className="tassel-handle"
            type="button"
            aria-expanded={open}
            aria-controls="scroll-parchment"
            style={{
              transform: dragOffset ? `translateY(${dragOffset}px)` : undefined,
            }}
            onClick={() => {
              if (draggedOpenRef.current) {
                draggedOpenRef.current = false;
              } else {
                toggleScroll();
              }
            }}
            onPointerDown={(e) => {
              pointerStartYRef.current = e.clientY;
              draggedOpenRef.current = false;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (pointerStartYRef.current === null) return;
              const delta = Math.max(0, Math.min(48, e.clientY - pointerStartYRef.current));
              setDragOffset(delta * 0.45);
              if (delta > 28 && !open) {
                draggedOpenRef.current = true;
                toggleScroll(true);
                pointerStartYRef.current = null;
                setDragOffset(0);
              }
            }}
            onPointerUp={() => {
              pointerStartYRef.current = null;
              setDragOffset(0);
            }}
          >
            <span className="tassel-cord" />
            <span className="tassel-bead" />
            <span className="tassel-skirt" />
            <span id="tassel-tag" className="tassel-tag">
              {open ? 'पत्रिका उघडली आहे' : 'गोंडा ओढा किंवा स्पर्श करा'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
});
