import { EDUOS_ALSO, EDUOS_FEATURES, LAB_FOR, VR_MODULES } from '../data/content';
import { CtaBand, PageHero } from './PageParts';
import { ChatDemo, LabBooking, LabSectors, VRRun, VRWhy } from './Sections';
import { Eyebrow, Icon, Reveal, SplitHeading } from './ui';

export function EduOSPage() {
  return (
    <>
      <PageHero
        image="/brand/hero-eduos.jpg" kicker="Pillar 01 · EduOS AI tutor"
        title="A personal AI tutor for" accent="every student."
        lead="An AI-powered educational operating system that adapts to each learner, explains step by step and connects theory with practice."
        facts={[{ b: '24/7', t: 'Doubt solving' }, { b: 'NEP 2020', t: 'and PARAKH aligned' }, { b: '8 → PhD', t: 'One academic record' }, { b: 'Multilingual', t: 'Regional languages' }]}
      />
      <section className="sec wrap">
        <div className="split-2">
          <div>
            <Eyebrow>Digital Professor</Eyebrow>
            <SplitHeading text="Ask, understand," accent="move forward." />
            <Reveal as="p" className="lead">Students ask in their own words, switch language mid-conversation and get a short video when text is not enough. Built on RAG, LLM and SLM technology.</Reveal>
            <ul className="also">
              {EDUOS_ALSO.map((a, i) => <Reveal as="li" key={a} delay={i * 0.06}><Icon name="check" size={15} />{a}</Reveal>)}
            </ul>
          </div>
          <Reveal delay={0.15}><ChatDemo /></Reveal>
        </div>
      </section>
      <section className="sec wrap sec-tight">
        <div className="head">
          <Eyebrow>What it does</Eyebrow>
          <SplitHeading text="Built to teach," accent="not just answer." />
        </div>
        <div className="features">
          {EDUOS_FEATURES.map((f, i) => (
            <Reveal key={f.t} delay={(i % 4) * 0.06} className="feature">
              <span className="f-ic"><Icon name={f.i} size={22} /></span>
              <h4>{f.t}</h4>
              <p>{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Meet your" accent="Digital Professor." next={{ href: '#/vr', label: 'Next: VR Labs' }} />
    </>
  );
}

export function VRPage() {
  return (
    <>
      <PageHero
        image="/brand/hero-vr.jpg" kicker="Pillar 02 · VR Analytical Instrument Modules"
        title="Run real instruments in" accent="virtual reality."
        lead="Immersive virtual labs where students operate analytical instruments step by step on a headset such as Meta Quest, from sample preparation to result interpretation."
        facts={[{ b: '4', t: 'Labs ready for demo' }, { b: '126+', t: 'Instruments and techniques planned' }, { b: '15', t: 'Bacteria samples' }, { b: 'Meta Quest', t: 'and other headsets' }]}
      />
      <section className="sec wrap">
        <div className="split-2">
          <div>
            <Eyebrow>Why practise in VR</Eyebrow>
            <SplitHeading text="The real workflow," accent="without the risk." />
            <Reveal as="p" className="lead">Each module copies the real procedure, so the first time on a physical instrument is never the first time through the steps.</Reveal>
            <VRWhy />
          </div>
          <Reveal delay={0.15}><VRRun /></Reveal>
        </div>
      </section>
      <section className="sec wrap sec-tight">
        <div className="head">
          <Eyebrow>Module library</Eyebrow>
          <SplitHeading text="Ready today, and" accent="what is next." />
        </div>
        <div className="modules">
          <div className="mod-head"><span>Module</span><span>Status</span></div>
          {VR_MODULES.map(m => (
            <Reveal key={m.name} className="mod">
              <div><b>{m.name}</b><small>{m.full}</small></div>
              <p>{m.note}</p>
              <span className={`status ${m.ready ? 'ready' : 'dev'}`}>{m.ready ? 'Ready' : 'In development'}</span>
            </Reveal>
          ))}
          <p className="mod-foot">126+ further instruments and techniques on the roadmap.</p>
        </div>
      </section>
      <CtaBand title="Try a module" accent="on a headset." next={{ href: '#/labs', label: 'Next: Physical Labs' }} />
    </>
  );
}

export function LabsPage() {
  return (
    <>
      <PageHero
        image="/brand/hero-labs.webp" kicker="Pillar 03 · Physical Analytical Labs"
        title="Real instruments." accent="Real lab experience."
        lead="A planned network of fully equipped, industry-standard labs across India, built to close the gap left by colleges without proper equipment and procedures."
        facts={[{ b: 'HPLC', t: 'Liquid chromatography' }, { b: 'FTIR', t: 'Infrared spectroscopy' }, { b: 'UV-Vis', t: 'Spectrophotometer' }, { b: 'Pilot', t: 'Labs open now' }]}
      />
      <section className="sec wrap">
        <div className="split-2">
          <div>
            <Eyebrow>Book training online</Eyebrow>
            <SplitHeading text="Arrive prepared," accent="then perform." />
            <Reveal as="p" className="lead">Complete the VR module, pass the readiness check, then choose a slot on the real instrument.</Reveal>
            <LabSectors />
          </div>
          <Reveal delay={0.15}><LabBooking /></Reveal>
        </div>
      </section>
      <section className="sec wrap sec-tight">
        <div className="head">
          <Eyebrow>Open to</Eyebrow>
          <SplitHeading text="Who trains in" accent="our labs." />
        </div>
        <div className="for-grid">
          {LAB_FOR.map((f, i) => <Reveal key={f.t} delay={i * 0.06} className="for"><b>{f.t}</b><span>{f.d}</span></Reveal>)}
        </div>
      </section>
      <CtaBand title="Train on the" accent="real instrument." next={{ href: '#/subscription', label: 'See the plans' }} />
    </>
  );
}
