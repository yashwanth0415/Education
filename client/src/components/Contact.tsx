import { useState, type FormEvent } from 'react';
import { INTERESTS, ROLES } from '../data/content';
import { Eyebrow, Icon, Reveal, SplitHeading } from './ui';
import { Logo } from './Header';

type Status = 'idle' | 'sending' | 'ok' | 'error';

export function DemoForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', role: ROLES[1], interest: INTERESTS[0] });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (form.phone && !/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('ok');
        setMessage(`Thank you, ${form.name.split(' ')[0]}. We reply within one working day.`);
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus('error');
        setMessage(data.error || 'Please check the highlighted fields.');
      }
    } catch {
      setStatus('error');
      setMessage('We could not reach the server. Please email support@hayasar.com.');
    }
  };

  return (
    <section className="sec wrap" id="demo">
      <div className="demo">
        <div className="demo-copy">
          <Eyebrow>Book a demo</Eyebrow>
          <SplitHeading text="See all three pillars" accent="in action." />
          <Reveal as="p" className="lead">Get a live demo of EduOS, try a VR instrument module and plan physical lab training for your students or institution.</Reveal>
          <Reveal className="demo-meta">
            <a href="mailto:support@hayasar.com"><Icon name="mail" size={18} />support@hayasar.com</a>
            <span><Icon name="flask" size={18} />Pilot labs in India, locations announced at launch</span>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="demo-card">
          {status === 'ok' ? (
            <div className="demo-ok">
              <span className="ok-ic"><Icon name="check" size={28} /></span>
              <h3>Request received</h3>
              <p>{message}</p>
              <button className="btn-ghost" onClick={() => { setStatus('idle'); setForm(f => ({ ...f, name: '', email: '', phone: '' })); }}>Send another request</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3>Request a demo <small>We reply within one working day.</small></h3>
              <div className="f-row">
                <label className={errors.name ? 'err' : ''}>Full name<input value={form.name} onChange={set('name')} autoComplete="name" />{errors.name && <em>{errors.name}</em>}</label>
              </div>
              <div className="f-row two">
                <label className={errors.phone ? 'err' : ''}>Phone<input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" />{errors.phone && <em>{errors.phone}</em>}</label>
                <label className={errors.email ? 'err' : ''}>Email<input value={form.email} onChange={set('email')} type="email" autoComplete="email" />{errors.email && <em>{errors.email}</em>}</label>
              </div>
              <fieldset>
                <legend>I am a</legend>
                <div className="pills">{ROLES.map(r => <button type="button" key={r} className={form.role === r ? 'on' : ''} onClick={() => setForm(f => ({ ...f, role: r }))}>{r}</button>)}</div>
              </fieldset>
              <fieldset>
                <legend>Interested in</legend>
                <div className="pills">{INTERESTS.map(r => <button type="button" key={r} className={form.interest === r ? 'on' : ''} onClick={() => setForm(f => ({ ...f, interest: r }))}>{r}</button>)}</div>
              </fieldset>
              <button className="btn-primary wide" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : <>Request my demo <Icon name="arrow" size={16} /></>}</button>
              {status === 'error' && <p className="f-msg">{message}</p>}
              <p className="f-note">Your details are used only to arrange your demo.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-top">
          <div className="f-brand">
            <Logo />
            <p>EduOS AI tutor, VR Analytical Instrument Modules and Physical Analytical Labs, on one learning journey.</p>
          </div>
          <div><h5>Pillars</h5><a href="#eduos">EduOS</a><a href="#vr">VR instrument modules</a><a href="#labs">Physical labs</a><a href="#subscription">Subscription</a></div>
          <div><h5>Company</h5><a href="#pillars">About</a><a href="#demo">For institutions</a><a href="#demo">Careers</a><a href="#demo">Contact</a></div>
          <div><h5>Legal</h5><a href="#top">Privacy policy</a><a href="#top">Terms of use</a><a href="#top">Refund policy</a><a href="#top">Cookie policy</a></div>
        </div>
        <div className="f-word" aria-hidden="true">HAYASAR</div>
        <div className="f-bot"><span>© 2026 Hayasar Edumetrix. All rights reserved.</span><span>Learn · Experience · Perform</span><a href="mailto:support@hayasar.com">support@hayasar.com</a></div>
      </div>
    </footer>
  );
}
