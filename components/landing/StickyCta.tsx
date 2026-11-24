'use client';

import { useEffect, useState } from 'react';
import { site, CTA_LINES } from '@/lib/site';
import { ArrowRightIcon, CoupleIcon, ShieldCheckIcon } from '@/components/shared/icons';

/**
 * BEAT 12 · STICKY CTA  (page chrome, a weld: not gated)
 *
 * Shown from page load on all devices, and hidden when the finale arrives, so the peak and the footer
 * LAUNCH folds into it are never covered. Because it steps aside at the
 * end, it needs no reserved height on the page.
 *
 * Structure matched to resetbyshrutisolanki.in (23 Sep 2026): a COLUMN, not
 * a row. Lit beam across the top edge, the full CTA beneath it, then a
 * two-item trust row. The price tag and the countdown that used to flank the
 * button are gone: the reference carries neither, and three competing
 * elements on one line left the button too narrow to hold its own label.
 *
 * Server-renders visible. Hidden (at the finale) means inert: aria-hidden
 * and out of the tab order, so a keyboard user never lands on an
 * off-screen link.
 */
export function StickyCta() {
  const [atFinale, setAtFinale] = useState(false);

  useEffect(() => {
    const finale = document.getElementById('finale');
    const obs: IntersectionObserver[] = [];

    if (finale) {
      const io = new IntersectionObserver(([e]) => setAtFinale(e.isIntersecting), { threshold: 0 });
      io.observe(finale);
      obs.push(io);
    }
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  // Visible from first paint; only steps aside at the finale.
  const on = !atFinale;

  return (
    <div className={`sdp-stuck${on ? ' on' : ''}`} aria-hidden={!on}>
      <span className="sdp-stuck-beam" aria-hidden />
      <div className="sdp-stuck-inner">
        <a className="sdp-stuck-go" href={site.checkoutUrl} tabIndex={on ? 0 : -1} data-cta>
          <span className="cta-label">
            <span className="cta-l">{CTA_LINES[0]}</span> <span className="cta-l">{CTA_LINES[1]}</span>
          </span>
          <span className="arrow" aria-hidden>
            <ArrowRightIcon />
          </span>
        </a>
        <ul className="sdp-stuck-trust">
          <li>
            <span className="trust-ic" aria-hidden>
              <ShieldCheckIcon size={14} />
            </span>
            <b>100%</b> Money-Back Guarantee
          </li>
          <li>
            <span className="trust-ic" aria-hidden>
              <CoupleIcon size={14} />
            </span>
            <b>2,000+</b> Fertility Journeys Guided
          </li>
        </ul>
      </div>
    </div>
  );
}
