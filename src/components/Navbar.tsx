import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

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
          {weddingData.couple.displayTitle}
        </a>
        <nav aria-label="Wedding sections">
          <ul className="nav-links">
            <li>
              <a href="#invitation">Invitation</a>
            </li>
            <li>
              <a href="#save-the-date">Save the Date</a>
            </li>
            <li>
              <a href="#functions">Functions</a>
            </li>
            <li>
              <a href="#our-story">Our Story</a>
            </li>
            <li>
              <a href="#location">Destination</a>
            </li>
          </ul>
        </nav>
        <button
          id="nav-menu-btn"
          className="nav-menu-btn"
          type="button"
          aria-label="Toggle menu"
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
          Welcome
        </a>
        <a href="#invitation" onClick={closeMenu}>
          The Invitation
        </a>
        <a href="#save-the-date" onClick={closeMenu}>
          Save the Date
        </a>
        <a href="#functions" onClick={closeMenu}>
          Wedding Functions
        </a>
        <a href="#our-story" onClick={closeMenu}>
          Our Story
        </a>
        <a href="#location" onClick={closeMenu}>
          Wedding Destination
        </a>
      </div>
    </>
  );
});
