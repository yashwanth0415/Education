import { useEffect, useRef, useState } from 'react';
import { HERO_CHIPS, HERO_SLIDES } from '../data/content';
import { gsap, SplitText, prefersReducedMotion } from '../lib/scroll';
import { Icon } from './ui';

const SLIDE_MS = 3200;

/**
 * Cinematic hero with a three-image carousel for the pillars: Physical Labs,
 * VR Labs, and EduOS. Copy animates in with SplitText; slides crossfade.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const introDone = useRef(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActive(i => (i + 1) % HERO_SLIDES.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const sec = root.current;
    if (!sec) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const split = new SplitText('.hero-title', { type: 'lines,words', mask: 'lines', linesClass: 'h-line' });
      split.words.forEach(w => { if ((w as HTMLElement).closest('.gold-text')) (w as HTMLElement).classList.add('gold-text'); });

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('.hero-slide.is-active .hero-img', { scale: 1.22, autoAlpha: 0 }, { scale: 1.04, autoAlpha: 1, duration: 2.8, ease: 'power3.out' })
        .from('.hero-kicker', { y: 18, autoAlpha: 0, duration: 1 }, 0.35)
        .from(split.words, { yPercent: 115, duration: 1.4, stagger: 0.045 }, 0.45)
        .from('.hero-sub', { y: 24, autoAlpha: 0, duration: 1.2 }, 0.95)
        .from('.hero-ctas > *', { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 1.1)
        .from('.hero-line', { scaleX: 0, duration: 1.6, ease: 'power3.inOut' }, 1.1)
        .from('.hero-chips li', { y: 16, autoAlpha: 0, duration: 1, stagger: 0.07 }, 1.25)
        .from('.hero-dots', { autoAlpha: 0, duration: 1 }, 1.4)
        .from('.scroll-cue', { autoAlpha: 0, duration: 1 }, 1.6);
      if (reduce) { tl.progress(1); introDone.current = true; return; }

      tl.add(() => {
        introDone.current = true;
        gsap.to('.hero-slide.is-active .hero-img', {
          scale: 1.1, xPercent: -1.5, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1,
        });
      });

      gsap.to('.hero-media', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-copy', { yPercent: -14, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: '75% top', scrub: true } });
      gsap.to('.hero-veil', { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
    }, sec);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!introDone.current || prefersReducedMotion()) return;
    const img = root.current?.querySelector<HTMLElement>('.hero-slide.is-active .hero-img');
    if (!img) return;
    gsap.killTweensOf(img);
    gsap.fromTo(img, { scale: 1.08, xPercent: 0 }, {
      scale: 1.04, duration: 1.2, ease: 'power2.out',
      onComplete: () => {
        gsap.to(img, { scale: 1.1, xPercent: -1.5, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      },
    });
  }, [active]);

  return (
    <section
      className="hero"
      id="top"
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-media" aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => (
          <div key={slide.src} className={`hero-slide${i === active ? ' is-active' : ''}`}>
            <img
              className="hero-img"
              src={slide.src}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-copy wrap">
        <p className="hero-kicker"><span className="dot" />Hayasar Edumetrix</p>
        <h1 className="hero-title">From concept to the<br /><span className="gold-text">real instrument.</span></h1>
        <p className="hero-sub">An AI tutor, virtual instrument labs and real analytical labs, joined into one journey from the first concept to the real instrument.</p>
        <div className="hero-ctas">
          <a href="#/contact" className="btn-primary">Book a demo <Icon name="arrow" size={16} /></a>
          <a href="#pillars" className="btn-ghost">Explore the pillars</a>
        </div>
        <span className="hero-line" />
        <ul className="hero-chips">
          {HERO_CHIPS.map(c => <li key={c.b}><b>{c.b}</b><span>{c.t}</span></li>)}
        </ul>
        <div className="hero-dots" role="tablist" aria-label="Hero images">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={slide.label}
              className={i === active ? 'on' : ''}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
      <div className="scroll-cue"><span>Scroll</span><i /></div>
    </section>
  );
}
