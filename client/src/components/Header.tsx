import { useEffect, useState } from 'react';
import { NAV } from '../data/content';
import { stopScroll } from '../lib/scroll';
import { Icon } from './ui';

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Hayasar Edumetrix home">
      <img src="/brand/emblem.png" alt="" />
      <span className="logo-word">HAYASAR<small>EDUMETRIX</small></span>
    </a>
  );
}

export function Nav({ onAsk, page = 'home' }: { onAsk: () => void; page?: 'home' | 'about-us' | 'register' | 'contact' }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let ticking = false;
    const ids = NAV.map(n => n.href.slice(1));
    const update = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      let cur = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id;
      }
      setActive(cur);
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  useEffect(() => { stopScroll(open); }, [open]);

  const isOn = (href: string) => {
    const id = href.slice(1);
    if (page === 'about-us' || page === 'register' || page === 'contact') return page === id;
    if (id === 'top') return !active || active === 'top';
    return active === id;
  };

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
            <a href="#demo" className="btn-primary sm">Book a demo</a>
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
          <a href="#demo" className="menu-cta" style={{ transitionDelay: '0.45s' }}>Book a demo <Icon name="arrow" size={18} /></a>
          <p className="menu-foot">support@hayasar.com</p>
        </div>
      </div>
    </>
  );
}
