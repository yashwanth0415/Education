/** Hash routes: each page has its own URL and works on any static host. */
export type Page = 'home' | 'about' | 'eduos' | 'vr' | 'labs' | 'subscription' | 'contact' | 'register';

export const PAGE_TITLES: Record<Page, string> = {
  home: 'Hayasar Edumetrix | EduOS AI Tutor, VR Instrument Labs & Physical Analytical Labs',
  about: 'About Us | Hayasar Edumetrix',
  eduos: 'EduOS AI Tutor | Hayasar Edumetrix',
  vr: 'VR Instrument Labs | Hayasar Edumetrix',
  labs: 'Physical Analytical Labs | Hayasar Edumetrix',
  subscription: 'Subscription Plans | Hayasar Edumetrix',
  contact: 'Book a Demo | Hayasar Edumetrix',
  register: 'Register | Hayasar Edumetrix',
};

export function readPage(): Page {
  const id = window.location.hash.replace(/^#\/?/, '');
  return id in PAGE_TITLES ? (id as Page) : 'home';
}
