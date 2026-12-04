import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, stopScroll } from '../lib/scroll';

const SEEN = 'hayasar-intro';

/** Plays once per browser session, and only when arriving on the landing page. */
export function shouldPlayIntro(page: string) {
  if (page !== 'home' || prefersReducedMotion()) return false;
  try { return !sessionStorage.getItem(SEEN); } catch { return true; }
}

export default function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };

  useEffect(() => {
    stopScroll(true);
    const t = window.setTimeout(() => setLeaving(true), 2600);
    return () => { window.clearTimeout(t); stopScroll(false); };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* private window */ }
    cb.current.onReveal();
    stopScroll(false);
    const t = window.setTimeout(() => cb.current.onDone(), 950);
    return () => window.clearTimeout(t);
  }, [leaving]);

  return (
    <div className={`intro ${leaving ? 'leaving' : ''}`} onClick={() => setLeaving(true)}>
      <div className="intro-in">
        <div className="intro-emblem">
          <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" /></svg>
          <img src="/brand/emblem.png" alt="" />
        </div>
        <p className="intro-name">{'HAYASAR'.split('').map((c, i) => <span key={i} style={{ animationDelay: `${0.7 + i * 0.06}s` }}>{c}</span>)}</p>
        <p className="intro-sub">EDUMETRIX</p>
        <p className="intro-tag"><span>Learn</span><span>Experience</span><span>Perform</span></p>
      </div>
      <button type="button" className="intro-skip">Skip intro</button>
    </div>
  );
}
