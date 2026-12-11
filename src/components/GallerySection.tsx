import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { MonogramEmblem } from './MonogramEmblem';
import { OrnamentDivider } from './OrnamentDivider';

export const GallerySection = memo(function GallerySection() {
  const gallery = weddingData.gallery;
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const openLightbox = useCallback((idx: number) => {
    setActiveIdx(idx);
    setOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setOpen(false);
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      setActiveIdx((idx + gallery.length) % gallery.length);
    },
    [gallery.length]
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeLightbox, gallery.length]);

  const currentItem = gallery[activeIdx];

  return (
    <>
      <section
        id="our-story"
        className="invite-section gallery-section mandala-bg"
        data-section-name="विवाह स्थळ"
      >
        <div className="section-inner">
          <div className="section-header reveal">
            <p className="section-eyebrow">अनमोल क्षण</p>
            <h2 className="section-title">आमची गोष्ट</h2>
            <p className="section-script-sub">
              दोन मने, एक सुंदर प्रवास.
            </p>
            <OrnamentDivider />
          </div>
          <div className="editorial-gallery">
            {gallery.map((item, idx) => (
              <figure
                key={item.id}
                className={`gallery-item ${item.gridClass} reveal`}
                data-gallery-idx={idx}
                tabIndex={0}
                role="button"
                aria-label={`${item.slotLabel} पूर्ण आकारात पहा`}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
              >
                <div className="gallery-photo-box">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="gallery-placeholder-inner">
                      <MonogramEmblem className="w-24 h-24 mb-2" />
                      <p
                        className="font-display"
                        style={{
                          fontSize: '0.72rem',
                          letterSpacing: '0.16em',
                          color: 'var(--wine)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {item.slotLabel}
                      </p>
                      <p
                        className="font-serif"
                        style={{
                          fontSize: '1.02rem',
                          fontStyle: 'italic',
                          color: 'var(--ink-soft)',
                          marginTop: '4px',
                        }}
                      >
                        आकाश आणि राणी
                      </p>
                    </div>
                  )}
                </div>
                <figcaption className="gallery-caption-plate">
                  <p className="gallery-caption-text">“{item.caption}”</p>
                  <p className="gallery-zoom-tag">पूर्ण छायाचित्र पाहण्यासाठी स्पर्श करा</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <div
        id="lightbox"
        className={`lightbox-overlay${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="वर-वधू छायाचित्र दर्शन"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          id="lightbox-close"
          className="lightbox-close"
          type="button"
          aria-label="छायाचित्र दर्शन बंद करा"
          onClick={closeLightbox}
        >
          ×
        </button>
        <button
          id="lightbox-prev"
          className="lightbox-nav lightbox-prev"
          type="button"
          aria-label="मागील छायाचित्र"
          onClick={() => goTo(activeIdx - 1)}
        >
          <svg
            width="20"
            height="20"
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
          id="lightbox-stage"
          className="lightbox-stage"
          onTouchStart={(e) => {
            touchStartXRef.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartXRef.current;
            if (Math.abs(diff) > 40) {
              goTo(activeIdx + (diff < 0 ? 1 : -1));
            }
            touchStartXRef.current = null;
          }}
        >
          {currentItem.imageUrl ? (
            <img
              id="lightbox-img"
              className="lightbox-img"
              src={currentItem.imageUrl}
              alt={currentItem.alt}
              decoding="async"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="lightbox-placeholder-card">
              <MonogramEmblem className="w-36 h-36 mb-4" />
              <p
                className="font-display"
                style={{
                  fontSize: '0.82rem',
                  letterSpacing: '0.2em',
                  color: 'var(--wine)',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                {currentItem.slotLabel}
              </p>
              <p
                className="font-serif"
                style={{
                  fontSize: '1.25rem',
                  fontStyle: 'italic',
                  color: 'var(--ink-soft)',
                  maxWidth: '360px',
                }}
              >
                {currentItem.caption}
              </p>
            </div>
          )}
        </div>
        <button
          id="lightbox-next"
          className="lightbox-nav lightbox-next"
          type="button"
          aria-label="पुढील छायाचित्र"
          onClick={() => goTo(activeIdx + 1)}
        >
          <svg
            width="20"
            height="20"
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
        <div className="lightbox-footer">
          <p id="lightbox-caption" className="lightbox-caption">
            “{currentItem.caption}”
          </p>
          <div id="lightbox-dots" className="lightbox-dots">
            {gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`lightbox-dot${idx === activeIdx ? ' active' : ''}`}
                aria-label={`छायाचित्र ${idx + 1} पहा`}
                onClick={() => goTo(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
});
