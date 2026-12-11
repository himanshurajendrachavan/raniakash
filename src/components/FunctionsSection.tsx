import { memo, useCallback, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { FunctionIllustration } from './FunctionIllustration';
import { OrnamentDivider } from './OrnamentDivider';

export const FunctionsSection = memo(function FunctionsSection() {
  const functionsList = weddingData.functions;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex(
        (prev) => (prev + delta + functionsList.length) % functionsList.length
      );
    },
    [functionsList.length]
  );

  const getPosition = (idx: number) => {
    const len = functionsList.length;
    const offset = (idx - activeIndex + len) % len;
    if (offset === 0) return 'center';
    if (offset === 1) return 'right';
    if (offset === len - 1) return 'left';
    return 'hidden';
  };

  return (
    <section
      id="functions"
      className="invite-section functions-section mandala-bg"
      data-section-name="आमची गोष्ट"
    >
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
        <div className="section-header reveal">
          <p className="section-eyebrow">मंगल सोहळे</p>
          <h2 className="section-title">विवाह सोहळे</h2>
          <p className="section-script-sub functions-subtitle">
            तीन मंगल सोहळे, आणि आयुष्यभराची एक सुंदर सुरुवात.
          </p>
          <OrnamentDivider />
        </div>
        <div className="carousel-wrapper reveal">
          <div
            id="fn-carousel"
            className="carousel-stage"
            role="region"
            aria-label="विवाह सोहळ्यांची झलक"
            onTouchStart={(e) => {
              touchStartXRef.current = e.changedTouches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartXRef.current;
              if (Math.abs(diff) > 40) {
                step(diff < 0 ? 1 : -1);
              }
              touchStartXRef.current = null;
            }}
          >
            {functionsList.map((fn, idx) => (
              <article
                key={fn.id}
                className="fn-card"
                data-index={idx}
                data-pos={getPosition(idx)}
                onClick={() => {
                  if (idx !== activeIndex) setActiveIndex(idx);
                }}
              >
                <img
                  src={weddingData.artwork.floralCorner}
                  alt=""
                  width={838}
                  height={838}
                  loading="lazy"
                  decoding="async"
                  className="fn-card-floral bl"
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
                  className="fn-card-floral br"
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                />
                <span className="fn-badge">{fn.badge}</span>
                <div className="fn-illustration" aria-hidden="true">
                  {fn.imageUrl ? (
                    <img
                      src={fn.imageUrl}
                      alt={fn.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fn-illustration-photo"
                    />
                  ) : (
                    <FunctionIllustration variant={fn.theme} />
                  )}
                </div>
                <div className="fn-heading-group">
                  <h3 className="fn-title">{fn.title}</h3>
                  <OrnamentDivider className="fn-divider" />
                  <p className="fn-description">“{fn.description}”</p>
                </div>
                <div className="fn-details">
                  <p className="fn-detail-row">
                    <span className="fn-detail-label">तारीख</span> {fn.date}
                  </p>
                  <p className="fn-detail-row">
                    <span className="fn-detail-label">{fn.timeLabel}</span> {fn.time}
                  </p>
                  {fn.venue && (
                    <p className="fn-detail-row">
                      <span className="fn-detail-label">स्थळ</span> {fn.venue}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="carousel-controls">
            <button
              id="fn-prev"
              className="carousel-arrow"
              type="button"
              aria-label="मागील सोहळा"
              onClick={() => step(-1)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <div
              id="fn-dots"
              className="carousel-dots"
              role="tablist"
              aria-label="सोहळा निवडा"
            >
              {functionsList.map((fn, idx) => (
                <button
                  key={fn.id}
                  className={`carousel-dot${idx === activeIndex ? ' active' : ''}`}
                  data-slide={idx}
                  type="button"
                  aria-label={fn.title}
                  aria-selected={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
            <button
              id="fn-next"
              className="carousel-arrow"
              type="button"
              aria-label="पुढील सोहळा"
              onClick={() => step(1)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
          <p className="swipe-hint">
            प्रत्येक सोहळा पाहण्यासाठी बाणांवर क्लिक करा किंवा स्वाइप करा
          </p>
        </div>
      </div>
    </section>
  );
});
