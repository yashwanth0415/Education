import Hero from './Hero';
import { Eyebrow, SplitHeading, Reveal } from './ui';
import { PILLARS } from '../data/content';
import { Approach, Audience, Faq } from './Sections';

export function AboutUs({ onAsk }: { onAsk: () => void }) {
  return (
    <>
      <Hero />
      <section className="sec wrap" id="about-us">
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
