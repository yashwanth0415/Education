import type { ReactNode } from 'react';
import { Icon, Reveal, SplitHeading } from './ui';

export function PageHero({ image, kicker, title, accent, lead, facts, children }: {
  image: string; kicker: string; title: string; accent: string; lead: string;
  facts: { b: string; t: string }[]; children?: ReactNode;
}) {
  return (
    <section className="ph">
      <img className="ph-img" src={image} alt="" fetchPriority="high" />
      <div className="ph-shade" />
      <div className="wrap ph-in">
        <p className="ph-kicker">{kicker}</p>
        <h1 className="ph-title">{title} <span className="gold-text">{accent}</span></h1>
        <p className="ph-lead">{lead}</p>
        <div className="ph-ctas">
          <a href="#/contact" className="btn-primary">Book a demo <Icon name="arrow" size={16} /></a>
          {children}
        </div>
      </div>
      <ul className="wrap ph-facts">
        {facts.map(f => <li key={f.t}><b>{f.b}</b><span>{f.t}</span></li>)}
      </ul>
    </section>
  );
}

export function CtaBand({ title, accent, next }: { title: string; accent: string; next: { href: string; label: string } }) {
  return (
    <section className="wrap cta-band-wrap">
      <div className="cta-band">
        <SplitHeading text={title} accent={accent} />
        <Reveal className="cta-band-actions">
          <a href="#/contact" className="btn-primary">Book a demo <Icon name="arrow" size={16} /></a>
          <a href={next.href} className="btn-ghost">{next.label}</a>
        </Reveal>
      </div>
    </section>
  );
}
