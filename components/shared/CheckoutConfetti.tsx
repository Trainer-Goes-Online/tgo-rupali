'use client';

import { useEffect } from 'react';

/**
 * One confetti burst when the checkout loads. Same motion as
 * resetbyshrutisolanki.in/checkout: both screen edges fire inwards together,
 * three times, 180ms apart. Colours come from this site's :root tokens.
 *
 * The library is imported on demand, so it never delays the form, and it is
 * skipped entirely for visitors who prefer reduced motion.
 */
const COLOUR_TOKENS = ['--action', '--action-bright', '--action-deep', '--brand', '--brand-bright', '--action-fill'];
const VOLLEYS = 3;
const VOLLEY_GAP_MS = 180;

export function CheckoutConfetti() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const timers: number[] = [];

    import('canvas-confetti')
      .then(({ default: confetti }) => {
        if (cancelled) return;
        const root = getComputedStyle(document.documentElement);
        const colors = COLOUR_TOKENS.map((t) => root.getPropertyValue(t).trim()).filter(Boolean);

        const fire = (side: 'left' | 'right') =>
          confetti({
            particleCount: 60,
            angle: side === 'left' ? 60 : 120,
            spread: 62,
            startVelocity: 58,
            origin: { x: side === 'left' ? 0 : 1, y: 0.62 },
            colors,
            zIndex: 2147483000,
            scalar: 1.05,
            ticks: 220,
            disableForReducedMotion: true,
          });
        const volley = () => {
          fire('left');
          fire('right');
        };

        volley();
        for (let i = 1; i < VOLLEYS; i += 1) timers.push(window.setTimeout(volley, VOLLEY_GAP_MS * i));
      })
      .catch(() => {
        /* Decorative: a failed chunk must never affect the checkout. */
      });

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
