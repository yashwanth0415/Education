import { useEffect, useState } from 'react';
import { bindAnchorLinks, initSmoothScroll, scrollToTarget, ScrollTrigger } from './lib/scroll';
import { Nav } from './components/Header';
import Hero from './components/Hero';
import PillarStory from './components/PillarStory';
import Finale from './components/Finale';
import Intro, { shouldPlayIntro } from './components/Intro';
import { Journey } from './components/Sections';
import { DemoForm, Footer } from './components/Contact';
import AskEduOS from './components/AskEduOS';
import { AboutUs } from './components/AboutUs';
import { Register } from './components/Register';
import { EduOSPage, VRPage, LabsPage } from './components/PillarPages';
import SubscriptionPage from './components/SubscriptionPage';
import { PAGE_TITLES, readPage, type Page } from './lib/routes';

export default function App() {
  const [askOpen, setAskOpen] = useState(false);
  const [page, setPage] = useState<Page>(readPage);
  const [intro, setIntro] = useState(() => (shouldPlayIntro(readPage()) ? 'playing' : 'done'));

  useEffect(() => {
    const onHash = () => {
      // Plain in-page anchors (#pillars) must not change the page.
      const h = window.location.hash;
      if (h === '' || h === '#' || h.startsWith('#/')) setPage(readPage());
    };
    window.addEventListener('hashchange', onHash);
    window.history.scrollRestoration = 'manual';
    initSmoothScroll();
    const unbind = bindAnchorLinks();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      unbind();
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
    scrollToTarget(0, 0, true);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(t);
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'about': return <AboutUs onAsk={() => setAskOpen(true)} />;
      case 'eduos': return <EduOSPage />;
      case 'vr': return <VRPage />;
      case 'labs': return <LabsPage />;
      case 'subscription': return <SubscriptionPage />;
      case 'contact': return <div className="page-top"><DemoForm /></div>;
      case 'register': return <div className="page-top"><Register /></div>;
      default: return (
        <>
          <Hero />
          <PillarStory />
          <Journey />
          <Finale />
        </>
      );
    }
  };

  return (
    <>
      {intro !== 'done' && <Intro onReveal={() => setIntro('revealing')} onDone={() => setIntro('done')} />}
      <Nav onAsk={() => setAskOpen(true)} page={page} />
      {/* Mounted as the intro lifts, so the hero's entrance is actually seen. */}
      {intro !== 'playing' && (
        <>
          <main key={page}>{renderPage()}</main>
          <Footer />
        </>
      )}
      <AskEduOS open={askOpen} setOpen={setAskOpen} />
    </>
  );
}
