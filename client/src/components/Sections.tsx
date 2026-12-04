import { useEffect, useRef, useState } from 'react';
import {
  CHAT, VR_STEPS, VR_WHY, LAB_SECTORS, LAB_INSTRUMENTS, LAB_SLOTS, JOURNEY, APPROACH, AUDIENCE, FAQ,
} from '../data/content';
import { Eyebrow, Icon, Reveal, SplitHeading, useInView } from './ui';

/* ------------------------------------------------------------------- EduOS */
export function ChatDemo() {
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

/* --------------------------------------------------------------------- VR */
export function VRRun() {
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

export function VRWhy() {
  return (
    <div className="why">
      {VR_WHY.map((w, i) => <Reveal key={w.t} delay={i * 0.08} className="why-i"><b>{w.t}</b><span>{w.d}</span></Reveal>)}
    </div>
  );
}

/* ----------------------------------------------------------- Physical labs */
export function LabSectors() {
  return (
    <Reveal className="sectors">
      <div><small>Piloting now</small>{LAB_SECTORS.now.map(s => <span key={s} className="chip on">{s}</span>)}</div>
      <div><small>Expanding next</small>{LAB_SECTORS.next.map(s => <span key={s} className="chip">{s}</span>)}</div>
    </Reveal>
  );
}

export function LabBooking() {
  const [inst, setInst] = useState('HPLC');
  const [slot, setSlot] = useState<number | null>(null);
  return (
    <div className="booking">
          <div className="bk-top"><span className="live"><i />Pilot lab · open</span></div>
          <h4>Hayasar Analytical Lab</h4>
          <p className="bk-sub">Hands-on instrument training</p>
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
        </div>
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
