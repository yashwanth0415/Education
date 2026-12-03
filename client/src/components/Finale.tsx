import { useEffect, useRef } from 'react';
import { gsap, SplitText, prefersReducedMotion } from '../lib/scroll';
import { Icon } from './ui';

/**
 * Closing scene: the logo reveal frame from the brand film. The frame opens
 * from a rounded inset to full-bleed as it scrolls in, with parallax depth.
 */
export default function Finale() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = root.current;
    if (!sec || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.fin-frame', { clipPath: 'inset(9% 7% 9% 7% round 28px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true },
      });
      gsap.fromTo('.fin-img', { scale: 1.25, yPercent: -6 }, {
        scale: 1.02, yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      const split = new SplitText('.fin-title', { type: 'lines,words', mask: 'lines' });
      split.words.forEach(w => { if ((w as HTMLElement).closest('.gold-text')) (w as HTMLElement).classList.add('gold-text'); });
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 45%', toggleActions: 'play none none reverse' }, defaults: { ease: 'expo.out' } })
        .from('.fin-kicker', { y: 16, autoAlpha: 0, duration: 1 })
        .from(split.words, { yPercent: 115, duration: 1.3, stagger: 0.04 }, '<0.1')
        .from('.fin-ctas > *', { y: 18, autoAlpha: 0, duration: 1, stagger: 0.08 }, '<0.5');
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section className="finale" ref={root} aria-label="Learn, Experience, Perform">
      <div className="fin-frame">
        <img className="fin-img" src="/brand/finale.webp" alt="Hayasar Edumetrix logo with the learning, VR and physical lab scenes" loading="lazy" />
        <div className="fin-shade" />
        <div className="fin-copy wrap">
          <p className="fin-kicker">Learn · Experience · Perform</p>
          <h2 className="fin-title">One journey, from the first concept to the <span className="gold-text">real instrument.</span></h2>
          <div className="fin-ctas">
            <a href="#demo" className="btn-primary">Book a live demo <Icon name="arrow" size={16} /></a>
            <a href="#subscription" className="btn-ghost">See the yearly plan</a>
          </div>
        </div>
      </div>
    </section>
  );
}
