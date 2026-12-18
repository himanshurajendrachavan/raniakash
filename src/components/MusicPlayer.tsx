import {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { weddingData } from '../data/weddingData';

export interface MusicPlayerHandle {
  start: () => void;
  pause: () => void;
}

const TARGET_VOLUME = 0.45;
const FADE_IN_MS = 100;
const FADE_IN_STEP = 0.04;
const FADE_OUT_MS = 55;
const FADE_OUT_STEPS = 7;

export const MusicPlayer = memo(
  forwardRef<MusicPlayerHandle>((_, ref) => {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeIntervalRef = useRef<number | null>(null);
    const pendingPlayRef = useRef(false);

    const clearFade = useCallback(() => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
    }, []);

    const start = useCallback(() => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused || pendingPlayRef.current) return;

      clearFade();
      pendingPlayRef.current = true;
      try {
        audio.volume = 0.04;
      } catch {
        // Ignore on browsers where audio.volume is read-only
      }

      const playPromise = audio.play();
      const onStarted = () => {
        pendingPlayRef.current = false;
        setPlaying(true);
        let step = 0;
        fadeIntervalRef.current = window.setInterval(() => {
          step += 1;
          try {
            const nextVol = Math.min(TARGET_VOLUME, 0.04 + step * FADE_IN_STEP);
            audio.volume = nextVol;
            if (nextVol >= TARGET_VOLUME || step >= 12) {
              clearFade();
            }
          } catch {
            clearFade();
          }
        }, FADE_IN_MS);
      };

      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(onStarted).catch(() => {
          pendingPlayRef.current = false;
          setPlaying(false);
        });
      } else {
        onStarted();
      }
    }, [clearFade]);

    const pause = useCallback(() => {
      const audio = audioRef.current;
      pendingPlayRef.current = false;
      clearFade();

      if (!audio) {
        setPlaying(false);
        return;
      }

      if (audio.paused) {
        setPlaying(false);
        return;
      }

      setPlaying(false);
      let startVol = TARGET_VOLUME;
      try {
        startVol = audio.volume;
      } catch {
        startVol = TARGET_VOLUME;
      }

      let step = 0;
      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        const ratio = Math.max(0, 1 - step / FADE_OUT_STEPS);
        try {
          audio.volume = Math.max(0, startVol * ratio);
        } catch {
          // Ignore on iOS/Android where volume is read-only
        }
        if (step >= FADE_OUT_STEPS) {
          clearFade();
          audio.pause();
        }
      }, FADE_OUT_MS);
    }, [clearFade]);

    useImperativeHandle(ref, () => ({ start, pause }), [start, pause]);

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const handlePlay = () => setPlaying(true);
      const handlePause = () => {
        if (fadeIntervalRef.current === null) {
          setPlaying(false);
        }
      };
      const handleError = () => {
        pendingPlayRef.current = false;
        clearFade();
        setPlaying(false);
      };

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('error', handleError);

      return () => {
        clearFade();
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('error', handleError);
        audio.pause();
      };
    }, [clearFade]);

    return (
      <div className="bottom-right-stack">
        <button
          id="music-toggle"
          className={`music-fab${playing ? ' playing' : ''}`}
          type="button"
          aria-pressed={playing}
          aria-label="मंगलमय पार्श्वसंगीत सुरू किंवा बंद करा"
          onClick={() => (playing ? pause() : start())}
        >
          <span className="music-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span id="music-label" className="music-label">
            {playing ? 'संगीत बंद करा' : 'संगीत सुरू करा'}
          </span>
        </button>
        <a
          href={weddingData.branding.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="designer-credit-badge"
          title={`Designed by ${weddingData.branding.designerName} — ${weddingData.branding.designerRole}`}
          aria-label={`Designed by ${weddingData.branding.designerName} (${weddingData.branding.designerRole}) — Instagram`}
        >
          <span className="designer-credit-text">DESIGNED BY</span>
          <img
            src={weddingData.branding.logoUrl}
            alt={`${weddingData.branding.designerName} — ${weddingData.branding.designerRole}`}
            width={351}
            height={326}
            className="designer-credit-logo"
            decoding="async"
          />
        </a>
        <audio
          id="wedding-audio"
          ref={audioRef}
          src={weddingData.music.audioUrl}
          loop
          preload="metadata"
          playsInline
        />
      </div>
    );
  })
);

MusicPlayer.displayName = 'MusicPlayer';
