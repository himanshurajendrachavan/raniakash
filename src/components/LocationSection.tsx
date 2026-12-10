import { memo, useEffect, useRef } from 'react';
import { weddingData } from '../data/weddingData';
import { OrnamentDivider } from './OrnamentDivider';

interface LocationSectionProps {
  onShowToast: (message: string) => void;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    L?: any;
  }
}

export const LocationSection = memo(function LocationSection({
  onShowToast,
}: LocationSectionProps) {
  const mapElRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mapElRef.current;
    if (!el) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let map: any = null;
    let pollTimer: number | null = null;
    let cancelled = false;

    const initMap = () => {
      if (cancelled || map) return true;
      const L = window.L;
      if (!L) return false;

      map = L.map(el, {
        center: weddingData.location.coords,
        zoom: 14,
        scrollWheelZoom: false,
      });

      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 18,
        }
      ).addTo(map);

      const icon = L.divIcon({
        className: 'custom-gold-pin',
        html: '<div style="width:36px;height:36px;border-radius:50% 50% 50% 0;background:linear-gradient(135deg,#DFC084,#A77A37);transform:rotate(-45deg);border:2.5px solid #FFF9EF;box-shadow:0 6px 16px rgba(90,55,16,0.45);display:flex;align-items:center;justify-content:center;"><div style="width:10px;height:10px;border-radius:50%;background:#6E1F2F;"></div></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });

      L.marker(weddingData.location.coords, { icon })
        .addTo(map)
        .bindPopup(
          `<strong style="font-family:Cinzel,serif;color:#6E1F2F;">${weddingData.location.venueName}</strong><br/><span style="font-size:12px;">Use "Open in Google Maps" for exact turn-by-turn directions</span>`
        );

      return true;
    };

    if (!initMap()) {
      pollTimer = window.setInterval(() => {
        if (initMap() && pollTimer !== null) {
          window.clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 150);
    }

    return () => {
      cancelled = true;
      if (pollTimer !== null) window.clearInterval(pollTimer);
      if (map) map.remove();
    };
  }, []);

  const handleCopyAddress = () => {
    const fullText = `${weddingData.location.venueAddress} — ${weddingData.location.mapsUrl}`;
    const fallbackCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        onShowToast('Venue location copied to clipboard!');
      } catch {
        onShowToast(weddingData.location.venueName);
      }
      document.body.removeChild(textarea);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(fullText)
        .then(() => onShowToast('Venue location copied to clipboard!'))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  return (
    <section
      id="location"
      className="invite-section location-section mandala-bg"
      data-section-name="Closing Blessings"
    >
      <div className="section-inner">
        <div className="section-header reveal">
          <p className="section-eyebrow">{weddingData.location.eyebrow}</p>
          <h2 className="section-title">{weddingData.location.heading}</h2>
          <OrnamentDivider />
        </div>
        <div className="location-card reveal">
          <img
            src={weddingData.artwork.floralCorner}
            alt=""
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className="corner-rose bl"
            style={{ width: '140px', opacity: 0.72 }}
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
            className="corner-rose tr"
            style={{ width: '130px', opacity: 0.65 }}
            aria-hidden="true"
            referrerPolicy="no-referrer"
          />
          <div className="location-grid">
            <div className="location-info">
              <div className="pin-icon-wrap" aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="venue-name">{weddingData.location.venueName}</h3>
              <p className="venue-address">
                {weddingData.location.venueAddress}
                <br />
                <span style={{ fontSize: '1.05rem', fontStyle: 'italic' }}>
                  Wedding Date: {weddingData.date.display}
                </span>
              </p>
              <div className="location-actions">
                <a
                  id="directions-link"
                  href={weddingData.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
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
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  <span>GET DIRECTIONS</span>
                </a>
                <button
                  id="copy-address-btn"
                  className="btn-outline-gold"
                  type="button"
                  onClick={handleCopyAddress}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  <span>COPY ADDRESS</span>
                </button>
              </div>
            </div>
            <div className="map-frame">
              <div
                id="venue-map"
                ref={mapElRef}
                aria-label={`Interactive map of ${weddingData.location.venueName}`}
              />
              <a
                href={weddingData.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-click-banner"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
