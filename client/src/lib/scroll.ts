import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Smooth scrolling: Lenis driven by GSAP's ticker so ScrollTrigger animations
 * and the scroll position update in the same frame (no jitter).
 */
let lenis: Lenis | null = null;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isSmallScreen = () => window.matchMedia('(max-width: 900px)').matches;

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function stopScroll(stop: boolean) {
  if (!lenis) {
    document.documentElement.style.overflow = stop ? 'hidden' : '';
    return;
  }
  if (stop) lenis.stop();
  else lenis.start();
}

export function scrollToTarget(target: string | number, offset = 0, immediate = false) {
  const el = typeof target === 'string' ? (document.querySelector(target) as HTMLElement | null) : null;
  if (typeof target === 'string' && !el) return;
  const dest = el ?? (target as number);
  if (lenis) lenis.scrollTo(dest, { offset, duration: 1.6, immediate, force: immediate });
  else window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY + offset : (target as number), behavior: immediate ? 'instant' : 'smooth' });
}

/** Smooth-scrolls in-page anchors. Page routes (#/...) are left to the browser. */
export function bindAnchorLinks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    const href = a?.getAttribute('href');
    if (!href || href === '#') return;
    if (href.startsWith('#/')) {
      if (window.location.hash === href) { e.preventDefault(); scrollToTarget(0); }
      return;
    }
    e.preventDefault();
    scrollToTarget(href, -20);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

export { gsap, ScrollTrigger, SplitText };
