import { useEffect, useRef } from 'react';
import { HERO_CHIPS } from '../data/content';
import { gsap, SplitText, prefersReducedMotion } from '../lib/scroll';
import { Icon } from './ui';

/**
 * Cinematic hero: the golden pegasus frame from the brand film, revealed with
 * a slow zoom, a gentle idle drift and scroll parallax. Copy animates in with
 * SplitText line masks. All motion is GSAP (transform/opacity only).
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = root.current;
    if (!sec) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const split = new SplitText('.hero-title', { type: 'lines,words', mask: 'lines', linesClass: 'h-line' });
      split.words.forEach(w => { if ((w as HTMLElement).closest('.gold-text')) (w as HTMLElement).classList.add('gold-text'); });

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('.hero-img', { scale: 1.22, autoAlpha: 0 }, { scale: 1.04, autoAlpha: 1, duration: 2.8, ease: 'power3.out' })
        .from('.hero-kicker', { y: 18, autoAlpha: 0, duration: 1 }, 0.35)
        .from(split.words, { yPercent: 115, duration: 1.4, stagger: 0.045 }, 0.45)
        .from('.hero-sub', { y: 24, autoAlpha: 0, duration: 1.2 }, 0.95)
        .from('.hero-ctas > *', { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 1.1)
        .from('.hero-line', { scaleX: 0, duration: 1.6, ease: 'power3.inOut' }, 1.1)
        .from('.hero-chips li', { y: 16, autoAlpha: 0, duration: 1, stagger: 0.07 }, 1.25)
        .from('.scroll-cue', { autoAlpha: 0, duration: 1 }, 1.6);
      if (reduce) { tl.progress(1); return; }

      // slow idle drift so the frame never feels static
      tl.add(() => { gsap.to('.hero-img', { scale: 1.1, xPercent: -1.5, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 }); });

      // scroll: image sinks, copy lifts away, scene darkens
      gsap.to('.hero-media', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-copy', { yPercent: -14, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: '75% top', scrub: true } });
      gsap.to('.hero-veil', { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
    }, sec);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-media" aria-hidden="true">
        <picture>
          <source media="(max-width: 700px)" srcSet="/brand/hero-m.webp" />
          <img className="hero-img" src="/brand/hero.webp" alt="" fetchPriority="high" />
        </picture>
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-copy wrap">
        <p className="hero-kicker"><span className="dot" />Hayasar Edumetrix</p>
        <h1 className="hero-title">From the concept of ... to<br /><span className="gold-text">real instrument.</span></h1>
        <p className="hero-sub">An AI tutor, virtual instrument labs and real analytical labs, joined into one journey from the first concept to the real instrument.</p>
        <div className="hero-ctas">
          <a href="#demo" className="btn-primary">Book a demo <Icon name="arrow" size={16} /></a>
          <a href="#pillars" className="btn-ghost">Explore the pillars</a>
        </div>
        <span className="hero-line" />
        <ul className="hero-chips">
          {HERO_CHIPS.map(c => <li key={c.b}><b>{c.b}</b><span>{c.t}</span></li>)}
        </ul>
      </div>
      <div className="scroll-cue"><span>Scroll</span><i /></div>
    </section>
  );
}
