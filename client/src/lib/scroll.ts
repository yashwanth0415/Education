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

export function scrollToTarget(target: string | number, offset = 0) {
  const el = typeof target === 'string' ? (document.querySelector(target) as HTMLElement | null) : null;
  if (typeof target === 'string' && !el) return;
  const dest = el ?? (target as number);
  if (lenis) lenis.scrollTo(dest, { offset, duration: 1.6 });
  else window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY + offset : (target as number), behavior: 'smooth' });
}

const PAGE_HASHES = new Set(['top', 'about-us', 'register', 'contact']);

/** Intercepts in-page anchor clicks so they use smooth scrolling. */
export function bindAnchorLinks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const id = href.slice(1);
    e.preventDefault();

    // Page routes must update the hash so App can switch views
    if (PAGE_HASHES.has(id)) {
      if (window.location.hash !== href) window.location.hash = href;
      else window.dispatchEvent(new HashChangeEvent('hashchange'));
      requestAnimationFrame(() => scrollToTarget(0));
      return;
    }

    const el = document.querySelector(href);
    if (!el) {
      // Section lives on home — switch page via hash, then scroll once mounted
      window.location.hash = href;
      window.setTimeout(() => scrollToTarget(href, -20), 80);
      return;
    }

    if (window.location.hash !== href) history.pushState(null, '', href);
    scrollToTarget(href, -20);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

export { gsap, ScrollTrigger, SplitText };
