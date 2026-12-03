import { useEffect, useRef } from 'react';
import { PILLARS } from '../data/content';
import { gsap, isSmallScreen, prefersReducedMotion } from '../lib/scroll';
import { Eyebrow, Icon, Reveal, SplitHeading } from './ui';

/**
 * Pinned scroll story for the three pillars. Each pillar is a full-screen panel
 * with its own seamless clip from the brand film; scrolling wipes the next
 * panel in (clip-path) while the previous one recedes. Scrub + snap keep it
 * buttery and always landing on a pillar.
 */
export default function PillarStory() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    const small = isSmallScreen();
    const panels = gsap.utils.toArray<HTMLElement>('.pp', el);
    const videos = panels.map(p => p.querySelector('video') as HTMLVideoElement);
    const navItems = gsap.utils.toArray<HTMLElement>('.pp-nav li', el);
    let active = -1;

    const setActive = (i: number) => {
      if (i === active) return;
      active = i;
      navItems.forEach((n, k) => n.classList.toggle('on', k === i));
      videos.forEach((v, k) => {
        if (!v) return;
        if (k === i) {
          if (!v.src) { v.src = v.dataset.src!; v.load(); }
          v.play().catch(() => {});
        } else v.pause();
      });
    };

    const ctx = gsap.context(() => {
      // initial states
      panels.forEach((p, i) => {
        if (i > 0) gsap.set(p, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(p.querySelectorAll('.pp-anim'), i === 0 ? {} : { y: 60, autoAlpha: 0 });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${innerHeight * (panels.length - 1) * (small ? 1.1 : 1.35)}`,
          pin: true,
          scrub: reduce ? true : 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: reduce ? undefined : { snapTo: 'labels', duration: { min: 0.4, max: 0.9 }, delay: 0.12, ease: 'power2.inOut', inertia: false },
          onUpdate: self => {
            const i = Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1)));
            setActive(i);
            el.style.setProperty('--pp', String(self.progress));
          },
        },
      });

      tl.addLabel('p0');
      for (let i = 1; i < panels.length; i++) {
        const prev = panels[i - 1], next = panels[i];
        tl.to(prev.querySelectorAll('.pp-anim'), { y: -50, autoAlpha: 0, stagger: 0.04, duration: 0.45, ease: 'power2.in' }, `p${i - 1}+=0.05`)
          .to(prev.querySelector('.pp-media'), { scale: 1.12, yPercent: -6, duration: 1 }, `p${i - 1}`)
          .to(next, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' }, `p${i - 1}`)
          .fromTo(next.querySelector('.pp-media'), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'power2.out' }, `p${i - 1}`)
          .to(next.querySelectorAll('.pp-anim'), { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.5, ease: 'power3.out' }, `p${i - 1}+=0.55`)
          .addLabel(`p${i}`);
      }
    }, el);

    // start the first clip when the section approaches
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && active === -1) setActive(0);
      if (!e.isIntersecting) videos.forEach(v => v?.pause());
      else if (active >= 0) videos[active]?.play().catch(() => {});
    }, { rootMargin: '200px 0px' });
    io.observe(el);

    return () => { ctx.revert(); io.disconnect(); };
  }, []);

  const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches;

  return (
    <section id="pillars" className="pillars-sec">
      <div className="wrap pillars-intro">
        <Eyebrow>Three core pillars</Eyebrow>
        <SplitHeading text="One platform, from first concept to" accent="real instrument." />
        <Reveal as="p" className="lead">Hayasar Edumetrix joins an AI tutor, virtual instrument labs and physical analytical labs, so students arrive in industry confident and skilled.</Reveal>
      </div>

      <div className="pstage" ref={stage}>
        {PILLARS.map((p, i) => (
          <article key={p.no} className={`pp ${i === 1 ? 'right' : ''}`} style={{ zIndex: i + 1 }} aria-label={`Pillar ${p.no}: ${p.title}`}>
            <div className="pp-media">
              <video muted loop playsInline preload="none" poster={`/clips/${p.clip}.jpg`}
                data-src={`/clips/${p.clip}-${small ? 'm' : 'd'}.mp4`} aria-hidden="true" />
            </div>
            <div className="pp-shade" />
            <div className="pp-content wrap">
              <p className="pp-tag pp-anim">Pillar {p.no} · {p.title}</p>
              <h3 className="pp-title pp-anim">{p.headline}</h3>
              <p className="pp-text pp-anim">{p.text}</p>
              <ul className="pp-chips pp-anim">{p.chips.map(c => <li key={c}>{c}</li>)}</ul>
              <div className="pp-foot pp-anim">
                <span className="pp-incl"><Icon name="check" size={15} />{p.incl}</span>
                <a href={p.href} className="pp-link">{p.cta} <Icon name="arrow" size={15} /></a>
              </div>
            </div>
          </article>
        ))}
        <ol className="pp-nav" aria-hidden="true">
          {PILLARS.map(p => <li key={p.no}><b>{p.no}</b><span>{p.verb}</span><i /></li>)}
        </ol>
        <div className="pp-progress"><i /></div>
      </div>
    </section>
  );
}
