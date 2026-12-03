import { useEffect, useRef, useState } from 'react';
import {
  NEWS, STATS, EDUOS_FEATURES, EDUOS_ALSO, CHAT, VR_MODULES, VR_STEPS, VR_WHY,
  LAB_SECTORS, LAB_INSTRUMENTS, LAB_SLOTS, LAB_FOR, JOURNEY, PLAN, APPROACH, AUDIENCE, FAQ,
} from '../data/content';
import { Eyebrow, Icon, Reveal, SplitHeading, useCountUp, useInView } from './ui';

/* ------------------------------------------------------------------ Ticker */
export function Ticker() {
  const items = [...NEWS, ...NEWS];
  return (
    <section className="ticker" aria-label="Latest news">
      <span className="ticker-tag">Latest</span>
      <div className="ticker-mask">
        <div className="ticker-track">
          {items.map((n, i) => <span key={i}><Icon name="spark" size={12} />{n}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Stats */
function Stat({ value, suffix, label, run, delay }: { value: number; suffix: string; label: string; run: boolean; delay: number }) {
  const v = useCountUp(value, run, 1600 + delay * 400);
  return (
    <div className="stat">
      <div className="stat-v">{v}<span className="gold-text">{suffix}</span></div>
      <p>{label}</p>
    </div>
  );
}
export function Stats() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <section className="stats wrap" aria-label="Hayasar in numbers">
      <div ref={ref} className={`stats-grid reveal ${inView ? 'in' : ''}`}>
        {STATS.map((s, i) => <Stat key={s.label} {...s} run={inView} delay={i} />)}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- EduOS */
function ChatDemo() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '0px 0px -25% 0px' });
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [mood, setMood] = useState(0);
  useEffect(() => {
    if (!inView || shown >= CHAT.length) return;
    const next = CHAT[shown];
    const isBot = next.who !== 'me';
    if (isBot) setTyping(true);
    const t = setTimeout(() => { setTyping(false); setShown(s => s + 1); }, isBot ? 1300 : 700);
    return () => clearTimeout(t);
  }, [inView, shown]);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setMood(m => (m + 1) % 3), 2200);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <div className="chat-demo" ref={ref}>
      <div className="cd-head">
        <span className="cd-av"><img src="/brand/emblem.png" alt="" /></span>
        <div><b>Digital Professor</b><small>EduOS · Pharmaceutical Analysis</small></div>
        <span className="cd-lang">EN · తెలుగు</span>
      </div>
      <div className="cd-body">
        {CHAT.slice(0, shown).map((m, i) => m.who === 'video'
          ? <div key={i} className="cd-video"><span className="cd-play"><Icon name="play" size={14} /></span><div><b>Subject video ready</b><small>{m.text}</small></div></div>
          : <div key={i} className={`cd-msg ${m.who}`}>{m.text}{i === 1 && <ol className="cd-steps"><li>Mobile phase carries the sample</li><li>Stationary phase holds each compound differently</li><li>Weaker hold, earlier retention time</li></ol>}</div>)}
        {typing && <div className="cd-msg bot typing"><i /><i /><i /></div>}
      </div>
      <div className="cd-mood">
        <span>Mood check</span>
        {['Confused', 'Curious', 'Confident'].map((m, i) => <b key={m} className={i === mood ? 'on' : ''}>{m}</b>)}
      </div>
    </div>
  );
}

export function EduOS() {
  return (
    <section className="sec wrap" id="eduos">
      <div className="split-2">
        <div>
          <Eyebrow no="01">EduOS · AI tutor</Eyebrow>
          <SplitHeading text="A personal AI tutor for" accent="every student." />
          <Reveal as="p" className="lead">EduOS is an AI-powered educational operating system. It adapts to each learner, explains concepts step by step and connects theory with practice, so every student becomes confident, skilled and ready for industry.</Reveal>
          <Reveal className="built-on"><span>Built on</span>RAG, LLM and SLM technology · NEP 2020 and PARAKH aligned</Reveal>
          <ul className="also">
            {EDUOS_ALSO.map((a, i) => <Reveal as="li" key={a} delay={i * 0.06}><Icon name="check" size={15} />{a}</Reveal>)}
          </ul>
        </div>
        <Reveal delay={0.15}><ChatDemo /></Reveal>
      </div>
      <div className="features">
        {EDUOS_FEATURES.map((f, i) => (
          <Reveal key={f.t} delay={(i % 4) * 0.08} className="feature">
            <span className="f-ic"><Icon name={f.i} size={22} /></span>
            <h4>{f.t}</h4>
            <p>{f.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- VR */
function VRRun() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '0px 0px -20% 0px' });
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!inView || done >= VR_STEPS.length) return;
    const t = setTimeout(() => setDone(d => d + 1), done === 0 ? 500 : 650);
    return () => clearTimeout(t);
  }, [inView, done]);
  const pct = done / VR_STEPS.length;
  return (
    <div className="vr-run" ref={ref}>
      <div className="vr-top">
        <span><Icon name="headset" size={18} /> HPLC · run 03 · C18 column</span>
        <em>Meta Quest</em>
      </div>
      <div className="vr-ring">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="trk" /><circle cx="60" cy="60" r="52" className="val" style={{ strokeDashoffset: 327 * (1 - pct) }} /></svg>
        <div><b>{done} / 5</b><small>Steps completed</small></div>
      </div>
      <ul className="vr-steps">
        {VR_STEPS.map((s, i) => <li key={s} className={i < done ? 'ok' : ''}><span><Icon name="check" size={13} /></span>{s}</li>)}
      </ul>
      <div className="vr-metrics"><div><b>1</b><small>Error flagged</small></div><div><b>14 min</b><small>Time on task</small></div></div>
    </div>
  );
}

export function VRLabs() {
  return (
    <section className="sec vr-sec" id="vr">
      <div className="wrap">
        <div className="split-2 rev">
          <div>
            <Eyebrow no="02">VR Analytical Instrument Modules</Eyebrow>
            <SplitHeading text="Run real instruments in" accent="virtual reality." />
            <Reveal as="p" className="lead">Immersive, interactive virtual labs where students operate analytical instruments step by step on a VR headset such as Meta Quest. Each module copies the real workflow, from sample preparation to result interpretation.</Reveal>
            <div className="why">
              {VR_WHY.map((w, i) => <Reveal key={w.t} delay={i * 0.08} className="why-i"><b>{w.t}</b><span>{w.d}</span></Reveal>)}
            </div>
          </div>
          <Reveal delay={0.15}><VRRun /></Reveal>
        </div>
        <Reveal className="modules">
          <div className="mod-head"><span>Module</span><span>Status</span></div>
          {VR_MODULES.map(m => (
            <div key={m.name} className="mod">
              <div><b>{m.name}</b><small>{m.full}</small></div>
              <p>{m.note}</p>
              <span className={`status ${m.ready ? 'ready' : 'dev'}`}>{m.ready ? 'Ready' : 'In development'}</span>
            </div>
          ))}
          <p className="mod-foot">126+ further instruments and techniques on the roadmap · 10 modules in every yearly subscription.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Physical labs */
export function PhysicalLabs() {
  const [inst, setInst] = useState('HPLC');
  const [slot, setSlot] = useState<number | null>(null);
  return (
    <section className="sec wrap" id="labs">
      <div className="split-2">
        <div>
          <Eyebrow no="03">Physical Analytical Labs</Eyebrow>
          <SplitHeading text="Real instruments." accent="Real lab experience." />
          <Reveal as="p" className="lead">A planned network of fully equipped, industry-standard labs across India, built to close the gap left by colleges without proper equipment and procedures. Students, researchers, job seekers and faculty book training slots online.</Reveal>
          <Reveal className="sectors">
            <div><small>Piloting now</small>{LAB_SECTORS.now.map(s => <span key={s} className="chip on">{s}</span>)}</div>
            <div><small>Expanding next</small>{LAB_SECTORS.next.map(s => <span key={s} className="chip">{s}</span>)}</div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="booking">
          <div className="bk-top"><span className="live"><i />Pilot lab · open</span></div>
          <h4>Hayasar Analytical Lab</h4>
          <p className="bk-sub">Hands-on instrument training · 2 trainings in every yearly subscription</p>
          <div className="bk-inst">
            {LAB_INSTRUMENTS.map(i => <button key={i} className={inst === i ? 'on' : ''} onClick={() => setInst(i)}>{i}</button>)}
          </div>
          <p className="bk-pre"><Icon name="check" size={14} />Prerequisite met: <b>{inst} VR module</b> completed and readiness check passed</p>
          <div className="bk-week"><span>This week</span><span>6 slots · 4 available</span></div>
          <div className="bk-slots">
            {LAB_SLOTS.map((s, i) => (
              <button key={i} disabled={!s.open} className={slot === i ? 'on' : ''} onClick={() => setSlot(i)}>
                <small>{s.d}</small>{s.t}
              </button>
            ))}
          </div>
          <p className="bk-msg">{slot === null ? 'Choose a slot to preview booking.' : `Preview: ${inst} training on ${LAB_SLOTS[slot].d} at ${LAB_SLOTS[slot].t}. Book a demo to reserve real slots.`}</p>
        </Reveal>
      </div>
      <div className="for-grid">
        {LAB_FOR.map((f, i) => <Reveal key={f.t} delay={i * 0.08} className="for"><b>{f.t}</b><span>{f.d}</span></Reveal>)}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Journey */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height * 0.9)));
      el.style.setProperty('--jp', String(p));
      ticking = false;
    };
    const on = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', on, { passive: true });
    update();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <section className="sec journey" id="journey">
      <div className="wrap">
        <div className="head center">
          <Eyebrow>The student journey</Eyebrow>
          <SplitHeading text="Learn it, practise it," accent="prove it, perform it." />
          <Reveal as="p" className="lead">Every Hayasar learner follows the same four steps, from the concept on screen to the instrument on the bench.</Reveal>
        </div>
        <div className="steps" ref={ref}>
          <div className="steps-line"><i /></div>
          {JOURNEY.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1} className="step" style={{ ['--i' as string]: i }}>
              <span className="step-no">0{i + 1}</span>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Subscription */
function PlanItem({ n, u, t, d, run, i }: { n: number; u: string; t: string; d: string; run: boolean; i: number }) {
  const v = useCountUp(n, run, 1400 + i * 300);
  return (
    <div className="plan-i">
      <div className="plan-n">{v}<small>{u}</small></div>
      <h4>{t}</h4>
      <p>{d}</p>
    </div>
  );
}
export function Subscription() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <section className="sec wrap" id="subscription">
      <div className="plan" ref={ref}>
        <div className="plan-glow" />
        <div className="plan-head">
          <Eyebrow>Yearly subscription</Eyebrow>
          <SplitHeading text="All three pillars" accent="in one plan." />
          <Reveal as="p" className="lead">One subscription takes a learner through the full Hayasar journey: learn with EduOS, practise in VR, then train on real instruments.</Reveal>
          <Reveal className="plan-ctas"><a href="#demo" className="btn-primary">Request pricing <Icon name="arrow" size={16} /></a><span>Plans for institutions</span></Reveal>
        </div>
        <div className="plan-grid">
          {PLAN.map((p, i) => <PlanItem key={p.t} {...p} run={inView} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Approach */
export function Approach() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setActive(a => (a + 1) % APPROACH.length), 2600);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <section className="sec approach" ref={ref}>
      <div className="wrap">
        <Eyebrow>Our approach</Eyebrow>
        <div className="ap-words">
          {APPROACH.map((a, i) => (
            <button key={a.w} className={`ap ${i === active ? 'on' : ''}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="ap-w">{a.w}</span>
              <span className="ap-d">{a.d}</span>
            </button>
          ))}
        </div>
        <Reveal as="p" className="lead">Students learn best when they experience the science, perform it themselves and gain real confidence.</Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Audience */
export function Audience() {
  return (
    <section className="sec wrap audience">
      <div className="head">
        <Eyebrow>Who it is for</Eyebrow>
        <SplitHeading text="Built for everyone who" accent="learns in a lab." />
      </div>
      <div className="aud-grid">
        {AUDIENCE.map((a, i) => (
          <Reveal key={a.t} delay={i * 0.07} className="aud"><span className="aud-no">0{i + 1}</span><b>{a.t}</b><small>{a.d}</small></Reveal>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- FAQ */
export function Faq({ onAsk }: { onAsk: () => void }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec wrap" id="faq">
      <div className="split-2 faq-wrap">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <SplitHeading text="Frequently asked" accent="questions." />
          <Reveal as="p" className="lead">Can't find your answer? Ask EduOS, our AI tutor, or write to <a href="mailto:support@hayasar.com" className="ul">support@hayasar.com</a>.</Reveal>
          <Reveal><button className="btn-ghost" onClick={onAsk}><Icon name="spark" size={16} /> Ask EduOS</button></Reveal>
        </div>
        <div className="faq">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04} className={`faq-i ${open === i ? 'open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{f.q}</span><i><Icon name="plus" size={18} /></i>
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
