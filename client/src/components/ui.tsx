import { Fragment, useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from 'react';

/** True once the element has entered the viewport. */
export function useInView<T extends Element>(options: IntersectionObserverInit = { rootMargin: '0px 0px -10% 0px' }) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return [ref, inView] as const;
}

/** Eased count-up that starts when `run` becomes true. */
export function useCountUp(target: number, run: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return value;
}

/** Fades + lifts its children into view. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style }: {
  children: ReactNode; delay?: number; as?: ElementType; className?: string; style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ ...style, transitionDelay: `${delay}s` }}>
      {children}
    </Tag>
  );
}

/** Splits a heading into words that rise into view one by one. */
export function SplitHeading({ text, accent, as: Tag = 'h2', className = '' }: {
  text: string; accent?: string; as?: ElementType; className?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const words = text.split(' ');
  const accentWords = accent ? accent.split(' ') : [];
  let i = 0;
  const render = (w: string, gold: boolean) => {
    const n = i++;
    return (
      <Fragment key={`${w}-${n}`}>
        <span className="w"><span className={gold ? 'gold-text' : ''} style={{ transitionDelay: `${Math.min(n * 0.05, 0.6)}s` }}>{w}</span></span>{' '}
      </Fragment>
    );
  };
  return (
    <Tag ref={ref} className={`split ${inView ? 'in' : ''} ${className}`}>
      {words.map(w => render(w, false))}
      {accentWords.map(w => render(w, true))}
    </Tag>
  );
}

export function Eyebrow({ no, children }: { no?: string; children: ReactNode }) {
  return (
    <Reveal className="eyebrow">
      {no && <span className="eyebrow-no">{no}</span>}
      <span>{children}</span>
    </Reveal>
  );
}

const PATHS: Record<string, ReactNode> = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  avatar: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  video: <><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
  graph: <path d="M3 20h18M6 16l4-6 4 3 5-8" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  mood: <><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  memory: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  check: <path d="m5 12 5 5L20 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  spark: <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z" />,
  headset: <><path d="M3 10a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-3l-2-2h-2l-2 2H6a3 3 0 0 1-3-3z" /><circle cx="8" cy="12" r="1.2" /><circle cx="16" cy="12" r="1.2" /></>,
  flask: <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  play: <path d="M8 5v14l11-7z" />,
};

export function Icon({ name, size = 20, className = '' }: { name: keyof typeof PATHS | string; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
