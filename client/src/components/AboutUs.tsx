import { Eyebrow, SplitHeading, Reveal, Icon } from './ui';
import { PILLARS } from '../data/content';
import { Approach, Audience, Faq } from './Sections';
import './AboutUs.css';

export function AboutUs({ onAsk }: { onAsk: () => void }) {
  return (
    <>
      <section className="about-hero" id="top">
        <div className="wrap">
          <div className="about-hero-in">
            <div className="about-hero-content">
              <nav className="about-crumb" aria-label="Breadcrumb">
                <a href="#top">Home</a><i /><span>About us</span>
              </nav>
              <p className="about-hero-kicker">The thinking behind Hayasar</p>
              <h1 className="about-hero-title">Education should be <em>experienced,</em> not just explained.</h1>
              <p className="about-hero-copy">
                We bring AI-powered learning, immersive virtual labs and real-world analytical experiences together — helping learners move beyond theory and build the confidence to apply what they know.
              </p>
              <div className="about-hero-actions">
                <a href="#about-us" className="btn-primary">Discover our story <Icon name="arrow" size={16} /></a>
                <button type="button" className="about-hero-link" onClick={onAsk}>Meet EduOS <Icon name="arrow" size={15} /></button>
              </div>
              <div className="about-hero-scroll">A little about what drives us</div>
            </div>
            <div className="about-hero-visual">
              <img src="/brand/finale.webp" alt="Hayasar Edumetrix learning ecosystem combining digital learning and hands-on experiences" fetchPriority="high" />
              <span className="about-visual-top"><i /> Built around the learner</span>
              <span className="about-hero-index">01 / OUR STORY</span>
              <div className="about-visual-bottom">
                <small>Learn · Experience · Perform</small>
                <strong>One connected journey from curiosity to capability.</strong>
                <div className="about-visual-points">
                  <span>AI-powered learning</span><span>Immersive VR</span><span>Real lab practice</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
