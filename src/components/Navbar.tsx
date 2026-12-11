import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ScriptCoupleTitle } from './ScriptCoupleText';

export const Navbar = memo(function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let threshold = window.innerHeight * 0.45;

    const update = () => {
      rafId = 0;
      const shouldShow = window.scrollY > threshold;
      if (shouldShow !== visibleRef.current) {
        visibleRef.current = shouldShow;
        setVisible(shouldShow);
        if (!shouldShow) {
          setMenuOpen(false);
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      threshold = window.innerHeight * 0.45;
      onScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header id="top-nav" className={`top-nav${visible ? ' visible' : ''}`}>
        <a href="#welcome" className="nav-brand">
          <ScriptCoupleTitle />
        </a>
        <nav aria-label="विवाह निमंत्रण विभाग">
          <ul className="nav-links">
            <li>
              <a href="#invitation">निमंत्रण</a>
            </li>
            <li>
              <a href="#save-the-date">तारीख राखीव ठेवा</a>
            </li>
            <li>
              <a href="#functions">शुभ सोहळे</a>
            </li>
            <li>
              <a href="#our-story">आमची गोष्ट</a>
            </li>
            <li>
              <a href="#location">विवाह स्थळ</a>
            </li>
          </ul>
        </nav>
        <button
          id="nav-menu-btn"
          className="nav-menu-btn"
          type="button"
          aria-label="मेनू उघडा किंवा बंद करा"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </header>
      <div
        id="mobile-drawer"
        className={`mobile-drawer${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <a href="#welcome" onClick={closeMenu}>
          स्वागत
        </a>
        <a href="#invitation" onClick={closeMenu}>
          शुभमंगल निमंत्रण
        </a>
        <a href="#save-the-date" onClick={closeMenu}>
          तारीख राखीव ठेवा
        </a>
        <a href="#functions" onClick={closeMenu}>
          विवाह सोहळे
        </a>
        <a href="#our-story" onClick={closeMenu}>
          आमची गोष्ट
        </a>
        <a href="#location" onClick={closeMenu}>
          विवाह स्थळ
        </a>
      </div>
    </>
  );
});
