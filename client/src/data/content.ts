/* All homepage copy, taken from the Hayasar Edumetrix website. */

export const NAV = [
  { href: '#top', label: 'Home' },
  { href: '#about-us', label: 'About Us' },
  { href: '#eduos', label: 'EduOS' },
  { href: '#vr', label: 'VR Labs' },
  { href: '#labs', label: 'Physical Labs' },
  { href: '#subscription', label: 'Subscription' },
  { href: '#contact', label: 'Contact' },
  { href: '#register', label: 'Register' },
];

export const NEWS = [
  'Pilot Physical Analytical Labs are open for life sciences and pharmacy training',
  'VR modules ready for demo: HPLC, ATR/FTIR, UV-Visible and Microbiology',
  'Coming next in VR: dissection of 5 animals and human anatomy',
  'EduOS now teaches in multiple regional languages, aligned to NEP 2020 and PARAKH',
  'One yearly plan: 12 months of EduOS, 10 VR modules and 2 real-lab trainings',
  'Colleges and universities: book a live demo of all three pillars',
];

export const HERO_CHIPS = [
  { b: 'NEP 2020', t: 'and PARAKH aligned' },
  { b: '4 VR labs', t: 'ready for demo' },
  { b: '8 → PhD', t: 'one academic record' },
];

export const HERO_SLIDES = [
  { src: '/brand/hero-eduos.jpg', alt: 'Student learning with the EduOS AI tutor and holographic science lessons', label: 'EduOS' },
  { src: '/brand/hero-vr.jpg', alt: 'Scientist using a VR headset with holographic analytical instrument modules', label: 'VR Labs' },
  { src: '/brand/hero-labs.png', alt: 'Modern analytical lab with amber glassware and precision instruments', label: 'Physical Labs' },
];

export const STATS = [
  { value: 3, suffix: '', label: 'Core pillars, one journey' },
  { value: 4, suffix: '', label: 'VR instrument labs ready for demo' },
  { value: 126, suffix: '+', label: 'Instruments and techniques planned' },
  { value: 15, suffix: '', label: 'Bacteria samples in the micro lab' },
  { value: 12, suffix: '', label: 'Months of EduOS every year' },
  { value: 2, suffix: '', label: 'Real-lab trainings every year' },
];

export const PILLARS = [
  {
    no: '01', verb: 'Learn', title: 'EduOS', href: '#eduos', clip: 'learn',
    headline: 'A personal AI tutor for every student.',
    text: 'A digital professor that teaches, explains step by step and solves doubts 24/7, aligned to NEP 2020 and PARAKH, in regional languages.',
    chips: ['Digital Professor avatar', 'Doubt solving, 24/7', 'Regional languages', 'NEP 2020 & PARAKH'],
    incl: '12 months of EduOS in every yearly subscription', cta: 'Explore EduOS',
  },
  {
    no: '02', verb: 'Experience', title: 'VR Analytical Instrument Modules', href: '#vr', clip: 'experience',
    headline: 'Run real instruments in virtual reality.',
    text: 'Run real analytical instruments step by step on a VR headset such as Meta Quest, from sample preparation to result interpretation, with 126+ instruments and techniques on the roadmap.',
    chips: ['HPLC', 'ATR / FTIR', 'UV-Visible', 'Microbiology'],
    incl: '10 VR instrument modules in every yearly subscription', cta: 'Explore VR modules',
  },
  {
    no: '03', verb: 'Perform', title: 'Physical Analytical Labs', href: '#labs', clip: 'perform',
    headline: 'Real instruments. Real lab experience.',
    text: 'A planned network of fully equipped labs where students, researchers, job seekers and faculty book slots to train on real HPLC, FTIR and UV-Vis instruments.',
    chips: ['Pilot labs open', 'Life sciences', 'Pharmacy', 'Book slots online'],
    incl: '2 physical instrument trainings in every yearly subscription', cta: 'Explore the labs',
  },
];

export const EDUOS_FEATURES = [
  { t: 'Digital Professor avatar', d: 'A cloned professor avatar that teaches and explains like real faculty.', i: 'avatar' },
  { t: 'Subject video generation', d: 'Short explainer videos generated for any topic in the syllabus.', i: 'video' },
  { t: 'Graphics & examples', d: 'Diagrams, worked examples and visual analogies on demand.', i: 'graph' },
  { t: 'Doubt solving, 24/7', d: 'Real-time answers at midnight or the morning of an exam.', i: 'clock' },
  { t: 'Real AI professor interaction', d: 'Two-way conversation, follow-ups and viva-style practice.', i: 'chat' },
  { t: 'Student mood detection', d: 'Adjusts pace and tone when a learner is stuck, tired or confident.', i: 'mood' },
  { t: 'Domain-tuned learning', d: 'Models tuned for each subject domain, not generic answers.', i: 'target' },
  { t: 'Memory-based learning', d: 'Remembers what each student knows and continues from there.', i: 'memory' },
] as const;

export const EDUOS_ALSO = [
  'Curriculum aligned to NEP 2020 and PARAKH',
  'Learning in multiple regional languages',
  'Skill courses such as Python and IoT',
  'Psychometric assessments for strengths and career paths',
  'Cloud academic record from Class 8 to PhD',
];

export const CHAT = [
  { who: 'me', text: 'Why do two compounds leave the HPLC column at different times?' },
  { who: 'bot', text: 'It depends on how strongly each one is held by the stationary phase. Here is the path, step by step:' },
  { who: 'me', text: 'Can you explain it in Telugu?' },
  { who: 'bot', text: 'తప్పకుండా. Here is the same idea in Telugu, with a worked example from your syllabus.' },
  { who: 'me', text: 'Show me a short video on this.' },
  { who: 'video', text: 'HPLC separation, explained · 0:45' },
] as const;

export const VR_MODULES = [
  { name: 'HPLC', full: 'High Performance Liquid Chromatography', note: 'Sample preparation, system setup, run and chromatogram interpretation.', ready: true },
  { name: 'ATR / FTIR', full: 'Attenuated Total Reflectance – Fourier Transform Infrared', note: 'Includes ATR sampling and KBr pellet preparation.', ready: true },
  { name: 'UV-Visible', full: 'Ultraviolet–Visible spectroscopy', note: 'Blank, baseline, sample scan and absorbance reading.', ready: true },
  { name: 'Microbiology lab', full: 'Gram staining · Zone of Inhibition · MIC', note: 'Practise with 15 bacteria samples.', ready: true },
  { name: 'Dissection of 5 animals', full: 'Virtual dissection', note: 'Coming next in VR.', ready: false },
  { name: 'Human anatomy', full: 'Immersive anatomy', note: 'Coming next in VR.', ready: false },
];

export const VR_STEPS = ['Sample preparation', 'Instrument setup', 'Operation', 'Data collection', 'Result interpretation'];

export const VR_WHY = [
  { t: 'Practise as often as you need', d: 'Repeat a procedure until it is second nature.' },
  { t: 'No cost, risk or waiting', d: 'No reagents used, no breakage, no queue for equipment.' },
  { t: 'Good laboratory practice', d: 'Learn the correct procedure and GLP habits from day one.' },
];

export const LAB_SECTORS = {
  now: ['Life sciences', 'Pharmacy'],
  next: ['Medical & biomedical engineering', 'Chemistry', 'Agritech', 'Law', 'Spiritual sciences'],
};
export const LAB_INSTRUMENTS = ['HPLC', 'FTIR', 'UV-Vis'];
export const LAB_SLOTS = [
  { d: 'Mon', t: '10:00', open: true }, { d: 'Mon', t: '14:00', open: false },
  { d: 'Tue', t: '10:00', open: true }, { d: 'Wed', t: '11:30', open: true },
  { d: 'Thu', t: '15:00', open: false }, { d: 'Sat', t: '09:30', open: true },
];
export const LAB_FOR = [
  { t: 'Students', d: 'Move from virtual practice to handling the real instrument.' },
  { t: 'Researchers', d: 'Take an idea from concept to product.' },
  { t: 'Job seekers', d: 'Build the hands-on skills employers ask for.' },
  { t: 'Teaching staff', d: 'Strengthen practical expertise and teach it with confidence.' },
];

export const JOURNEY = [
  { t: 'Learn the concept', d: 'Study the theory in EduOS: curriculum-aligned, multilingual and explained step by step.' },
  { t: 'Practise in VR', d: 'Run the full procedure on a VR headset, from sample preparation to the result.' },
  { t: 'Interpret & check', d: 'Interpret the results and pass a readiness check before touching real equipment.' },
  { t: 'Perform it for real', d: 'Do the same practical on a real instrument in a Hayasar physical lab.' },
];

export const PLAN = [
  { n: 12, u: 'months', t: 'EduOS subscription', d: 'Your personal AI tutor, all year.' },
  { n: 10, u: 'modules', t: 'VR instrument practice', d: 'Ten instrument modules on a VR headset.' },
  { n: 2, u: 'trainings', t: 'Physical lab practice', d: 'Two real-instrument trainings in a Hayasar lab.' },
];

export const APPROACH = [
  { w: 'Feel.', d: 'See the science come alive with a digital professor, generated visuals and immersive VR.' },
  { w: 'Do.', d: 'Run the procedure yourself, first in VR, then on the real instrument.' },
  { w: 'Believe.', d: 'Walk into any lab or interview confident that you have done it before.' },
];

export const AUDIENCE = [
  { t: 'Students', d: 'Class 8 to PhD' },
  { t: 'Colleges & universities', d: 'Equip every learner' },
  { t: 'Researchers', d: 'Concept to product' },
  { t: 'Job seekers', d: 'Industry-ready skills' },
  { t: 'Faculty', d: 'Practical expertise' },
];

export const FAQ = [
  { q: 'What is Hayasar Edumetrix?', a: 'Hayasar Edumetrix brings together three pillars of science education: EduOS, an AI-powered tutor and educational operating system; VR Analytical Instrument Modules for immersive lab practice; and a network of Physical Analytical Labs for training on real instruments.' },
  { q: 'What is included in the yearly subscription?', a: 'Each yearly subscription includes 12 months of EduOS, practice on 10 VR instrument modules, and 2 instrument trainings in a Hayasar physical lab.' },
  { q: 'Which VR instrument modules are ready today?', a: 'HPLC, ATR/FTIR (including KBr pellet preparation), UV-Visible spectroscopy and a Microbiology lab (Gram staining, Zone of Inhibition and MIC with 15 bacteria samples) are ready for demo and installation. Dissection of 5 animals and Human Anatomy are in development, with 126+ instruments and techniques on the roadmap.' },
  { q: 'Which VR headsets are supported?', a: 'The modules run on VR headsets such as Meta Quest and other brands. Institutions can talk to us about headset options during a demo.' },
  { q: 'Is EduOS aligned with NEP 2020 and PARAKH?', a: 'Yes. EduOS delivers curriculum-aligned learning that follows NEP 2020 and PARAKH, in multiple regional languages, and keeps a cloud-based academic record from Class 8 to PhD.' },
  { q: 'Where are the physical labs and who can use them?', a: 'The labs are being piloted now, starting with life sciences and pharmacy. They are open to students, researchers, job seekers and teaching staff, who can book training slots online.' },
  { q: 'Can colleges and universities partner with Hayasar?', a: 'Yes. Institutions can bring EduOS, VR instrument modules and physical lab training to their students. Book a demo and our team will plan a rollout with you.' },
];

export const ROLES = ['Student', 'College / University', 'Researcher', 'Job seeker', 'Faculty member'];
export const INTERESTS = ['All three pillars', 'EduOS AI tutor', 'VR instrument modules', 'Physical lab training'];
