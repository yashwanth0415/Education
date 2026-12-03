import { useEffect, useState } from 'react';
import { bindAnchorLinks, initSmoothScroll, scrollToTarget, ScrollTrigger } from './lib/scroll';
import { Nav } from './components/Header';
import Hero from './components/Hero';
import PillarStory from './components/PillarStory';
import Finale from './components/Finale';
import {
  Ticker, Stats, EduOS, VRLabs, PhysicalLabs, Journey, Subscription,
} from './components/Sections';
import { DemoForm, Footer } from './components/Contact';
import AskEduOS from './components/AskEduOS';
import { AboutUs } from './components/AboutUs';
import { Register } from './components/Register';

export default function App() {
  const [askOpen, setAskOpen] = useState(false);
  const [page, setPage] = useState<'home' | 'about-us' | 'register' | 'contact'>('home');

  useEffect(() => {
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.substring(1);
      if (hash === 'about-us') setPage('about-us');
      else if (hash === 'register') setPage('register');
      else if (hash === 'contact') setPage('contact');
      else setPage('home');
    });
    const initialHash = window.location.hash.substring(1);
    if (initialHash === 'about-us') setPage('about-us');
    else if (initialHash === 'register') setPage('register');
    else if (initialHash === 'contact') setPage('contact');
    else setPage('home');

    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    initSmoothScroll();
    const unbind = bindAnchorLinks();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    return () => {
      unbind();
      window.removeEventListener('hashchange', () => {});
      window.removeEventListener('load', () => {});
    };
  }, []);

  useEffect(() => {
    scrollToTarget(0);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(t);
  }, [page]);

  const renderPage = () => {
    if (page === 'about-us') return <AboutUs onAsk={() => setAskOpen(true)} />;
    if (page === 'register') return <Register />;
    if (page === 'contact') return <DemoForm />;
    return (
      <>
        <Hero />
        <Ticker />
        <PillarStory />
        <Stats />
        <EduOS />
        <VRLabs />
        <PhysicalLabs />
        <Journey />
        <Subscription />
        <Finale />
        <DemoForm />
      </>
    );
  };

  return (
    <>
      <Nav onAsk={() => setAskOpen(true)} page={page} />
      <main>
        {renderPage()}
      </main>
      <Footer />
      <AskEduOS open={askOpen} setOpen={setAskOpen} />
    </>
  );
}
