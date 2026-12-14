import gsap from 'gsap';
import { useEffect, type RefObject } from 'react';

export function useGsapScrollReveal(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealElement = (el: HTMLElement, delay = 0) => {
      if (el.dataset.gsapDone === '1') return;
      el.dataset.gsapDone = '1';
      gsap.fromTo(
        el,
        { y: 18, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    };

    const targets = Array.from(
      scope.querySelectorAll<HTMLElement>('[data-gsap-reveal], [data-gsap-item]')
    );

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => {
        el.style.opacity = '1';
      });
      return;
    }

    const viewportH = window.innerHeight || 900;

    // Pre-prime only elements clearly below the fold so visible content is never flashed invisible
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportH * 0.95) {
        el.style.opacity = '0.01';
      } else {
        el.dataset.gsapDone = '1';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const parentGroup = el.closest('[data-gsap-group]');
          let staggerDelay = 0;
          if (parentGroup) {
            const siblings = Array.from(
              parentGroup.querySelectorAll<HTMLElement>('[data-gsap-item]')
            );
            const idx = siblings.indexOf(el);
            if (idx > 0) staggerDelay = Math.min(idx * 0.07, 0.28);
          }
          revealElement(el, staggerDelay);
          observer.unobserve(el);
        });
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    targets.forEach((el) => {
      if (el.dataset.gsapDone !== '1') {
        observer.observe(el);
      }
    });

    // Safety net: ensure no element can ever remain stuck at low opacity
    const safetyTimer = window.setTimeout(() => {
      targets.forEach((el) => {
        if (el.dataset.gsapDone !== '1') {
          el.style.opacity = '1';
          el.dataset.gsapDone = '1';
        }
      });
    }, 1800);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
      targets.forEach((el) => {
        gsap.killTweensOf(el);
        el.style.opacity = '';
        el.style.transform = '';
      });
    };
  }, [scopeRef]);
}
