import { Eyebrow, SplitHeading, Reveal, Icon } from './ui';
import { PILLARS } from '../data/content';
import { Approach, Audience, Faq } from './Sections';
import './AboutUs.css';

const SHOTS: Record<string, { img: string; href: string }> = {
  learn: { img: '/brand/hero-eduos.jpg', href: '#/eduos' },
  experience: { img: '/brand/hero-vr.jpg', href: '#/vr' },
  perform: { img: '/brand/hero-labs.webp', href: '#/labs' },
};

export function AboutUs({ onAsk }: { onAsk: () => void }) {
  return (
    <>
      <section className="ab-hero">
        <div className="wrap">
          <p className="ab-kicker">About Hayasar Edumetrix</p>
          <h1 className="ab-title">Education should be <span className="gold-text">experienced,</span> not just explained.</h1>
          <div className="ab-row">
            <p>We bring an AI tutor, virtual instrument labs and real analytical labs together, so learners move beyond theory and gain the confidence to apply what they know.</p>
            <div className="ab-actions">
              <a href="#story" className="btn-primary">Our story <Icon name="arrow" size={16} /></a>
              <button type="button" className="btn-ghost" onClick={onAsk}>Meet EduOS</button>
            </div>
          </div>
          <div className="ab-shots">
            {PILLARS.map(p => (
              <a key={p.no} href={SHOTS[p.clip].href} className="ab-shot">
                <img src={SHOTS[p.clip].img} alt="" />
                <span><small>{p.verb}</small><b>{p.title}</b></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="sec wrap" id="story">
        <div className="split-2">
          <div>
            <Eyebrow>Our Story</Eyebrow>
            <SplitHeading text="From concept to" accent="real-world impact." />
            <Reveal as="p" className="lead">Hayasar Edumetrix was founded on the belief that the future of education requires a blend of cutting-edge AI, immersive virtual reality, and tangible real-world lab experience. We bridge the gap between theoretical knowledge and industry skill.</Reveal>
            <Reveal className="built-on"><span>Built on</span>Pillar-based learning · NEP 2020 and PARAKH aligned</Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="pillar-summary">
              <h3>Our Pillars</h3>
              <ul className="pillar-list">
                {PILLARS.map((p) => (
                  <li key={p.no}>
                    <div className="pillar-info">
                      <span className="pillar-tag">Pillar {p.no}</span>
                      <div className="pillar-content">
                        <h4>{p.title}</h4>
                        <p>{p.headline}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <Approach />
      <Audience />
      <Faq onAsk={onAsk} />
    </>
  );
}
