import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SCROLL_STORAGE_PREFIX = 'li_b2b_scroll_';

export function useScrollRestoration() {
  const location = useLocation();
  const prevKeyRef = useRef<string>('');

  useEffect(() => {
    const routeKey = `${location.pathname}${location.search}`;
    const prevKey = prevKeyRef.current;

    if (prevKey && prevKey !== routeKey) {
      try {
        window.sessionStorage.setItem(
          `${SCROLL_STORAGE_PREFIX}${prevKey}`,
          String(window.scrollY || 0)
        );
      } catch {
        // Ignore sessionStorage errors
      }
    }
    prevKeyRef.current = routeKey;

    const params = new URLSearchParams(location.search);
    const targetSection = params.get('section') || params.get('target');

    if (targetSection) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.remove('section-highlight-flash');
          void el.offsetWidth;
          el.classList.add('section-highlight-flash');
        }
      }, 90);
      return () => window.clearTimeout(timer);
    }

    let savedY = 0;
    try {
      const raw = window.sessionStorage.getItem(`${SCROLL_STORAGE_PREFIX}${routeKey}`);
      savedY = raw ? Number(raw) : 0;
    } catch {
      savedY = 0;
    }

    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: Number.isFinite(savedY) ? savedY : 0, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [location.pathname, location.search]);
}
