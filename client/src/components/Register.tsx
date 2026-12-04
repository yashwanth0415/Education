import { useState, type FormEvent } from 'react';
import { Eyebrow, SplitHeading, Reveal } from './ui';

export function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) errs.email = 'Please enter a valid email address.';
    if (formData.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('sending');
    // NOTE: No actual backend API is implemented per requirements.
    await new Promise(resolve => setTimeout(resolve, 1500)); 
    setStatus('ok');
    setMessage(`Registration request successful for ${formData.name}. A confirmation email will be sent.`);
  };

  return (
    <section className="sec wrap" id="register">
      <div className="split-2">
        <div>
          <Eyebrow>Get Started</Eyebrow>
          <SplitHeading text="Start your journey" accent="with Hayasar Edumetrix." />
          <Reveal as="p" className="lead">Register today to gain access to the EduOS AI tutor, explore VR instrument modules, and plan your path to a real-world lab experience.</Reveal>
          <Reveal className="built-on"><span>Register for free</span>No credit card required. Access to demo modules available immediately.</Reveal>
        </div>
        <Reveal delay={0.15} className="register-card">
          <form onSubmit={submit} noValidate>
            <h3 className="card-title">Create Account</h3>
            <div className="f-row">
              <label className={errors.name ? 'err' : ''}>Full name<input name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />{errors.name && <em>{errors.name}</em>}</label>
            </div>
            <div className="f-row two">
              <label className={errors.email ? 'err' : ''}>Email<input name="email" value={formData.email} onChange={handleChange} type="email" required autoComplete="email" />{errors.email && <em>{errors.email}</em>}</label>
              <label className={errors.password ? 'err' : ''}>Password<input name="password" value={formData.password} onChange={handleChange} type="password" required autoComplete="new-password" />{errors.password && <em>{errors.password}</em>}</label>
            </div>
            <label className={errors.role ? 'err' : ''}>I am a
              <select name="role" value={formData.role} onChange={handleChange} className={errors.role ? 'err' : ''}>
                <option value="Student">Student</option>
                <option value="College / University">College / University</option>
                <option value="Researcher">Researcher</option>
                <option value="Job seeker">Job seeker</option>
              </select>
              {errors.role && <em>{errors.role}</em>}
            </label>
            <button className="btn-primary wide" disabled={status === 'sending'}>{status === 'sending' ? 'Registering…' : 'Register Now'}</button>
            {status === 'ok' && <p className="f-msg success">{message}</p>}
            {status === 'error' && <p className="f-msg error">{message}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}