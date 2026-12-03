import { useEffect, useState } from 'react';
import { bindAnchorLinks, initSmoothScroll, ScrollTrigger } from './lib/scroll';
import { Nav } from './components/Header';
import Hero from './components/Hero';
import PillarStory from './components/PillarStory';
import Finale from './components/Finale';
import {
  Ticker, Stats, EduOS, VRLabs, PhysicalLabs, Journey, Subscription, Approach, Audience, Faq,
} from './components/Sections';
import { DemoForm, Footer } from './components/Contact';
import AskEduOS from './components/AskEduOS';

export default function App() {
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    initSmoothScroll();
    const unbind = bindAnchorLinks();
    // re-measure pinned sections once fonts and media have settled
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    return unbind;
  }, []);

  return (
    <>
      <Nav onAsk={() => setAskOpen(true)} />
      <main>
        <Hero />
        <Ticker />
        <PillarStory />
        <Stats />
        <EduOS />
        <VRLabs />
        <PhysicalLabs />
        <Journey />
        <Subscription />
        <Approach />
        <Audience />
        <Faq onAsk={() => setAskOpen(true)} />
        <Finale />
        <DemoForm />
      </main>
      <Footer />
      <AskEduOS open={askOpen} setOpen={setAskOpen} />
    </>
  );
}
