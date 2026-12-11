import { useCallback, useEffect, useRef, useState } from 'react';
import { ClosingSection } from './components/ClosingSection';
import { FunctionsSection } from './components/FunctionsSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { LocationSection } from './components/LocationSection';
import { MusicPlayer, type MusicPlayerHandle } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { PetalCanvas, type PetalCanvasHandle } from './components/PetalCanvas';
import { RoyalEntrance } from './components/RoyalEntrance';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { weddingData } from './data/weddingData';

interface CachedSection {
  id: string;
  label: string;
  top: number;
  el: HTMLElement;
}

export default function App() {
  const petalRef = useRef<PetalCanvasHandle | null>(null);
  const musicRef = useRef<MusicPlayerHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);
  const nudgeToastTimerRef = useRef<number | null>(null);
  const userScrolledRef = useRef(false);
  const sectionCacheRef = useRef<CachedSection[]>([]);
  const guideStateRef = useRef({
    visible: false,
    text: 'पुढील: निमंत्रण',
    targetId: 'invitation',
  });

  const [doorsEntered, setDoorsEntered] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [guideVisible, setGuideVisible] = useState(false);
  const [guideNudge, setGuideNudge] = useState(false);
  const [guideText, setGuideText] = useState('पुढील: निमंत्रण');
  const [guideTargetId, setGuideTargetId] = useState('invitation');

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  }, []);

  // Body scroll lock while entrance doors are active
  useEffect(() => {
    if (doorsEntered) {
      document.body.classList.remove('doors-locked');
    } else {
      document.body.classList.add('doors-locked');
    }
    return () => {
      document.body.classList.remove('doors-locked');
    };
  }, [doorsEntered]);

  // Clean up one-shot timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (burstTimerRef.current !== null) window.clearTimeout(burstTimerRef.current);
      if (nudgeToastTimerRef.current !== null) {
        window.clearTimeout(nudgeToastTimerRef.current);
      }
    };
  }, []);

  // Reveal elements + pause off-screen infinite section animations
  const pendingRevealsRef = useRef<HTMLElement[]>([]);

  const sweepReveals = useCallback(() => {
    const pending = pendingRevealsRef.current;
    if (!pending.length) return;
    const vh = window.innerHeight;
    for (let i = pending.length - 1; i >= 0; i--) {
      const el = pending[i];
      if (el.classList.contains('in-view')) {
        pending.splice(i, 1);
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 100) {
        el.classList.add('in-view');
        pending.splice(i, 1);
      }
    }
  }, []);

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    pendingRevealsRef.current = reveals;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section')
    );

    if (typeof IntersectionObserver !== 'undefined') {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: '0px 0px 120px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));

      const animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.removeAttribute('data-anim-paused');
            } else {
              entry.target.setAttribute('data-anim-paused', 'true');
            }
          });
        },
        { threshold: 0, rootMargin: '120px 0px 120px 0px' }
      );
      sections.forEach((sec) => animObserver.observe(sec));

      return () => {
        revealObserver.disconnect();
        animObserver.disconnect();
      };
    }

    reveals.forEach((el) => el.classList.add('in-view'));
    pendingRevealsRef.current = [];
  }, []);

  // Sequentially decode below-the-fold HD images once entrance completes
  useEffect(() => {
    if (!doorsEntered) return;

    let cancelled = false;
    const urls = [
      weddingData.portraits.invitationPortraitUrl,
      ...weddingData.gallery.map((g) => g.imageUrl),
      weddingData.artwork.closingBackdrop,
      weddingData.portraits.closingPortraitUrl,
    ].filter(Boolean);

    const scheduleIdle = (cb: () => void) => {
      const w = window as Window & {
        requestIdleCallback?: (
          callback: () => void,
          opts?: { timeout: number }
        ) => number;
      };
      if (typeof w.requestIdleCallback === 'function') {
        w.requestIdleCallback(cb, { timeout: 1200 });
      } else {
        window.setTimeout(cb, 120);
      }
    };

    let idx = 0;
    const decodeNext = () => {
      if (cancelled || idx >= urls.length) return;
      const url = urls[idx++];
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      const done = () => {
        if (!cancelled) scheduleIdle(decodeNext);
      };
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        img.onload = done;
        img.onerror = done;
      }
    };

    scheduleIdle(decodeNext);
    return () => {
      cancelled = true;
    };
  }, [doorsEntered]);

  // Cached section positions + RAF-throttled scroll guide (zero scroll-time layout thrash)
  useEffect(() => {
    if (!doorsEntered) return;

    const rebuildCache = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>('main > section')
      );
      sectionCacheRef.current = nodes.map((el) => ({
        id: el.id,
        label: el.dataset.sectionName || 'पुढे जा',
        top: el.offsetTop,
        el,
      }));
    };

    const updateGuideFromScroll = () => {
      const cache = sectionCacheRef.current;
      if (!cache.length) return;
      const triggerY = window.scrollY + window.innerHeight * 0.45;
      let currentIndex = 0;
      for (let i = 0; i < cache.length; i++) {
        if (triggerY >= cache[i].top) {
          currentIndex = i;
        }
      }

      const nextSection = cache[currentIndex + 1];
      const prev = guideStateRef.current;

      if (nextSection) {
        const nextText = `पुढील: ${cache[currentIndex].label}`;
        if (!prev.visible) {
          prev.visible = true;
          setGuideVisible(true);
        }
        if (prev.text !== nextText) {
          prev.text = nextText;
          setGuideText(nextText);
        }
        if (prev.targetId !== nextSection.id) {
          prev.targetId = nextSection.id;
          setGuideTargetId(nextSection.id);
        }
      } else if (prev.visible) {
        prev.visible = false;
        setGuideVisible(false);
      }

      sweepReveals();
    };

    rebuildCache();
    updateGuideFromScroll();

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (window.scrollY > 80 && !userScrolledRef.current) {
          userScrolledRef.current = true;
          setGuideNudge(false);
        }
        updateGuideFromScroll();
      });
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        rebuildCache();
        updateGuideFromScroll();
      }, 150);
    };

    const mainEl = document.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(() => {
            rebuildCache();
            updateGuideFromScroll();
          })
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.clearTimeout(resizeTimer);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [doorsEntered]);

  const handleOpenStart = useCallback(() => {
    musicRef.current?.start();
    // Stagger petal burst slightly so frame 0 of 3D door swing stays locked at 60fps
    burstTimerRef.current = window.setTimeout(() => {
      petalRef.current?.burst(30);
    }, 240);
  }, []);

  const handleOpenComplete = useCallback(() => {
    setDoorsEntered(true);
    setGuideNudge(true);
    nudgeToastTimerRef.current = window.setTimeout(() => {
      if (!userScrolledRef.current) {
        showToast('निमंत्रणपत्रिका वाचण्यासाठी खाली स्क्रोल करा किंवा "पुढील" बटणावर स्पर्श करा');
      }
    }, 2200);
  }, [showToast]);

  const handleViewInvitation = useCallback(() => {
    petalRef.current?.burst(24);
    musicRef.current?.start();
    const target = document.getElementById('invitation');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleScrollUnrolled = useCallback(() => {
    petalRef.current?.burst(28);
  }, []);

  return (
    <>
      <PetalCanvas ref={petalRef} />
      <RoyalEntrance
        onOpenStart={handleOpenStart}
        onOpenComplete={handleOpenComplete}
      />
      <Navbar />
      <main>
        <HeroSection onViewInvitation={handleViewInvitation} />
        <InvitationSection />
        <SaveTheDateSection
          onScrollUnrolled={handleScrollUnrolled}
          onShowToast={showToast}
        />
        <FunctionsSection />
        <GallerySection />
        <LocationSection onShowToast={showToast} />
        <ClosingSection />
      </main>
      <button
        id="scroll-guide-fab"
        className={`scroll-guide-fab${guideVisible ? ' visible' : ''}${guideNudge ? ' nudge' : ''}`}
        type="button"
        aria-label="पुढील विभागाकडे जा"
        onClick={() => {
          userScrolledRef.current = true;
          setGuideNudge(false);
          const target = document.getElementById(guideTargetId);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span id="scroll-guide-text">{guideText}</span>
        <span className="scroll-guide-arrow" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <MusicPlayer ref={musicRef} />
      <div
        id="toast"
        className={`toast-box${toastVisible ? ' show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </>
  );
}
