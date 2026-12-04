import { useEffect, useState } from 'react';
import { NAV } from '../data/content';
import { stopScroll } from '../lib/scroll';
import type { Page } from '../lib/routes';
import { Icon } from './ui';

export function Logo() {
  return (
    <a href="#/" className="logo" aria-label="Hayasar Edumetrix home">
      <img src="/brand/emblem.png" alt="" />
      <span className="logo-word">HAYASAR<small>EDUMETRIX</small></span>
    </a>
  );
}

export function Nav({ onAsk, page }: { onAsk: () => void; page: Page }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [page]);

  useEffect(() => { stopScroll(open); }, [open]);

  const isOn = (href: string) => href === (page === 'home' ? '#/' : `#/${page}`);

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''}`}>
        <div className="nav-in">
          <Logo />
          <ul className="nav-links">
            {NAV.map(n => (
              <li key={n.href}><a href={n.href} className={isOn(n.href) ? 'on' : ''}>{n.label}</a></li>
            ))}
          </ul>
          <div className="nav-r">
            <button className="ask-btn" onClick={onAsk}><Icon name="spark" size={16} /><span>Ask EduOS</span></button>
            <a href="#/contact" className="btn-primary sm">Book a demo</a>
            <button className={`burger ${open ? 'open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <div className={`menu ${open ? 'open' : ''}`} onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="menu-in">
          {NAV.map((n, i) => (
            <a key={n.href} href={n.href} style={{ transitionDelay: `${0.05 * i + 0.1}s` }}><small>0{i + 1}</small>{n.label}</a>
          ))}
          <a href="#/contact" className="menu-cta" style={{ transitionDelay: '0.45s' }}>Book a demo <Icon name="arrow" size={18} /></a>
          <p className="menu-foot">support@hayasar.com</p>
        </div>
      </div>
    </>
  );
}
