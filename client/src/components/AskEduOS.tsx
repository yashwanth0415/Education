import { useEffect, useRef, useState, type FormEvent } from 'react';
import { findAnswer } from '../data/knowledge';
import { scrollToTarget } from '../lib/scroll';
import { Icon } from './ui';

interface Msg { who: 'me' | 'bot'; text: string; link?: { href: string; label: string } | null }

const SUGGESTIONS = ['What is EduOS?', 'Which VR modules are ready?', 'Who can use the physical labs?', 'What is in the yearly plan?', 'Can my college partner with you?'];

async function ask(message: string): Promise<{ answer: string; link?: { href: string; label: string } | null }> {
  try {
    const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) });
    if (res.ok) {
      const data = await res.json();
      if (data.ok) return data;
    }
  } catch { /* fall back to the bundled knowledge base */ }
  const e = findAnswer(message);
  return { answer: e.answer, link: e.link };
}

export default function AskEduOS({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ who: 'bot', text: 'Hi, I am EduOS, the Hayasar AI tutor. Ask me about the three pillars, the VR modules, the physical labs or the yearly plan.' }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [showFab, setShowFab] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = () => setShowFab(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' }); }, [msgs, typing]);
  useEffect(() => {
    if (open && window.matchMedia('(pointer: fine)').matches) setTimeout(() => field.current?.focus(), 250);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, setOpen]);

  const send = async (q: string) => {
    if (!q.trim() || typing) return;
    setMsgs(m => [...m, { who: 'me', text: q.trim() }]);
    setTyping(true);
    const [res] = await Promise.all([ask(q.trim()), new Promise(r => setTimeout(r, 700))]);
    setTyping(false);
    // stream the answer word by word
    const words = res.answer.split(' ');
    setMsgs(m => [...m, { who: 'bot', text: '' }]);
    for (let i = 0; i < words.length; i += 2) {
      await new Promise(r => setTimeout(r, 30));
      const chunk = words.slice(0, i + 2).join(' ');
      setMsgs(m => { const c = [...m]; c[c.length - 1] = { who: 'bot', text: chunk }; return c; });
    }
    setMsgs(m => { const c = [...m]; c[c.length - 1] = { who: 'bot', text: res.answer, link: res.link }; return c; });
  };

  const submit = (e: FormEvent) => { e.preventDefault(); const q = input; setInput(''); void send(q); };

  return (
    <>
      <button className={`ask-fab ${showFab && !open ? 'show' : ''}`} onClick={() => setOpen(true)} aria-label="Ask EduOS">
        <Icon name="spark" size={18} /><span>Ask EduOS</span>
      </button>
      <div className={`ask ${open ? 'open' : ''}`} role="dialog" aria-label="Ask EduOS" aria-hidden={!open}>
        <div className="ask-h">
          <span className="ask-av"><img src="/brand/emblem.png" alt="" /></span>
          <div><b>EduOS</b><small><i />Hayasar AI tutor · preview</small></div>
          <button onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        <div className="ask-b" ref={body} data-lenis-prevent>
          {msgs.map((m, i) => (
            <div key={i} className={`ask-m ${m.who}`}>
              {m.text}
              {m.link && <a href={m.link.href} onClick={e => { e.preventDefault(); setOpen(false); scrollToTarget(m.link!.href); }}>{m.link.label} →</a>}
            </div>
          ))}
          {typing && <div className="ask-m bot typing"><i /><i /><i /></div>}
        </div>
        <div className="ask-s" data-lenis-prevent>
          {SUGGESTIONS.map(s => <button key={s} onClick={() => void send(s)}>{s}</button>)}
        </div>
        <form className="ask-f" onSubmit={submit}>
          <input ref={field} value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about EduOS, VR labs, pricing…" aria-label="Your question" />
          <button aria-label="Send"><Icon name="arrow" size={17} /></button>
        </form>
        <p className="ask-note">Preview: sample answers from Hayasar’s content</p>
      </div>
    </>
  );
}
