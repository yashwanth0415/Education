import { BUNDLE, PLANS } from '../data/content';
import { Eyebrow, Icon, Reveal, SplitHeading } from './ui';

export default function SubscriptionPage() {
  return (
    <div className="page-top">
      <section className="wrap subs">
        <div className="head center">
          <Eyebrow>Single student</Eyebrow>
          <SplitHeading as="h1" text="Choose your" accent="plan." />
          <Reveal as="p" className="lead">One-month plans for individual learners. Pick the pillars you need.</Reveal>
        </div>
        <div className="tiers">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className={`tier ${p.featured ? 'featured' : ''}`}>
              <p className="tier-no">Plan 0{i + 1}</p>
              <h2>{p.name}</h2>
              <p className="tier-term">1 month</p>
              <ul>
                {p.features.map(f => (
                  <li key={f.t} className={f.state}>
                    <Icon name={f.state === 'yes' ? 'check' : f.state === 'later' ? 'clock' : 'close'} size={16} />
                    <span>{f.t}</span>
                  </li>
                ))}
              </ul>
              <a href="#/contact" className={p.featured ? 'btn-primary wide' : 'btn-ghost wide'}>Request pricing</a>
            </Reveal>
          ))}
        </div>

        <Reveal className="bundle">
          <div>
            <p className="tier-no">Bundle package</p>
            <h2>Learn together as a <span className="gold-text">group of {BUNDLE.students}.</span></h2>
            <p>One package shared by five students.</p>
            <a href="#/contact" className="btn-primary">Request bundle pricing <Icon name="arrow" size={16} /></a>
          </div>
          <ul>
            {BUNDLE.items.map(i => <li key={i.t}><b>{i.n}</b><span>{i.t}</span></li>)}
          </ul>
        </Reveal>
      </section>
    </div>
  );
}
