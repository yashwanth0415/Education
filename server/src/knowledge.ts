/**
 * Ask EduOS — preview knowledge base.
 * Answers are written from the Hayasar Edumetrix website content.
 * The same file is mirrored in client/src/data/knowledge.ts as an offline fallback.
 */
export interface Entry {
  keys: string[];
  answer: string;
  link?: { href: string; label: string };
}

export const KNOWLEDGE: Entry[] = [
  {
    keys: ['what is hayasar', 'hayasar', 'edumetrix', 'about', 'company', 'who are you'],
    answer:
      'Hayasar Edumetrix brings three pillars of science education together: EduOS, an AI tutor and educational operating system; VR Analytical Instrument Modules for immersive lab practice; and a network of Physical Analytical Labs for training on real instruments. One journey, from the first concept to the real instrument.',
    link: { href: '#/about', label: 'See the three pillars' },
  },
  {
    keys: ['eduos', 'ai tutor', 'tutor', 'digital professor', 'professor', 'avatar', 'doubt', 'rag', 'llm'],
    answer:
      'EduOS is an AI-powered educational operating system: a personal AI tutor that teaches, explains step by step and solves doubts 24/7. It includes a Digital Professor avatar, subject video generation, mood detection and memory-based learning, built on RAG, LLM and SLM technology.',
    link: { href: '#/eduos', label: 'Explore EduOS' },
  },
  {
    keys: ['language', 'telugu', 'hindi', 'tamil', 'regional', 'multilingual'],
    answer:
      'EduOS teaches in multiple regional languages. A student can ask a question in English and continue in Telugu, Hindi or Tamil with the same worked example from their syllabus.',
    link: { href: '#/eduos', label: 'See EduOS in action' },
  },
  {
    keys: ['nep', 'parakh', 'curriculum', 'aligned', 'syllabus'],
    answer:
      'Yes. EduOS delivers curriculum-aligned learning that follows NEP 2020 and PARAKH, in multiple regional languages, and keeps a cloud-based academic record from Class 8 to PhD.',
  },
  {
    keys: ['vr', 'virtual', 'module', 'modules', 'headset', 'quest', 'meta', 'immersive', 'simulation'],
    answer:
      'The VR Analytical Instrument Modules let students run real instruments step by step on a VR headset such as Meta Quest. Ready for demo today: HPLC, ATR/FTIR (with KBr pellet preparation), UV-Visible spectroscopy and a Microbiology lab with 15 bacteria samples. Dissection of 5 animals and Human Anatomy are in development, with 126+ instruments and techniques on the roadmap.',
    link: { href: '#/vr', label: 'Explore VR modules' },
  },
  {
    keys: ['hplc', 'chromatography', 'ftir', 'atr', 'uv', 'uv-vis', 'spectroscopy', 'microbiology', 'gram', 'mic'],
    answer:
      'Each VR module copies the real workflow: sample preparation, instrument setup, operation, data collection and result interpretation. HPLC, ATR/FTIR, UV-Visible and Microbiology (Gram staining, Zone of Inhibition and MIC) are ready for demo.',
    link: { href: '#/vr', label: 'See the module list' },
  },
  {
    keys: ['physical', 'lab', 'labs', 'real instrument', 'slot', 'book a slot', 'training', 'pilot'],
    answer:
      'Physical Analytical Labs are a planned network of fully equipped, industry-standard labs. Pilot labs are open now for life sciences and pharmacy. Students, researchers, job seekers and faculty book slots online to train on real HPLC, FTIR and UV-Vis instruments.',
    link: { href: '#/labs', label: 'Book a lab slot' },
  },
  {
    keys: ['price', 'pricing', 'cost', 'subscription', 'plan', 'yearly', 'fee', 'bundle', 'group'],
    answer:
      'For a single student there are three one-month plans: AI EduOS with VR and the physical lab; AI EduOS with VR, with physical lab access later; and AI EduOS only. A bundle for a group of 5 students includes 1 VR headset, 2 months of AI EduOS and 2 physical labs. Request a demo for pricing.',
    link: { href: '#/subscription', label: 'See the subscription' },
  },
  {
    keys: ['college', 'university', 'institution', 'partner', 'partnership', 'rollout'],
    answer:
      'Colleges and universities can bring EduOS, the VR instrument modules and physical lab training to their students. Book a live demo of all three pillars and the team will plan a rollout with you.',
    link: { href: '#/contact', label: 'Book a demo' },
  },
  {
    keys: ['journey', 'steps', 'how does it work', 'process', 'learn', 'practise', 'practice', 'perform'],
    answer:
      'Every learner follows four steps: learn the concept in EduOS, practise the full procedure in VR, interpret the results and pass a readiness check, then perform the same practical on a real instrument in a Hayasar lab.',
    link: { href: '#/', label: 'See the journey' },
  },
  {
    keys: ['contact', 'email', 'support', 'demo', 'reach', 'call', 'talk'],
    answer: 'You can write to support@hayasar.com, or request a live demo of all three pillars. The team replies within one working day.',
    link: { href: '#/contact', label: 'Request a demo' },
  },
  {
    keys: ['who', 'students', 'researchers', 'job seekers', 'faculty', 'for whom'],
    answer:
      'Hayasar is built for everyone who learns in a lab: students from Class 8 to PhD, colleges and universities, researchers taking an idea from concept to product, job seekers building industry-ready skills, and faculty strengthening practical expertise.',
  },
  {
    keys: ['hi', 'hello', 'hey', 'namaste', 'vanakkam'],
    answer: 'Hello! I am EduOS, the Hayasar AI tutor (preview). Ask me about the three pillars, the VR modules, the physical labs or the subscription plans.',
  },
];

export const FALLBACK: Entry = {
  keys: [],
  answer:
    'This preview of EduOS answers questions about Hayasar Edumetrix: EduOS, the VR instrument modules, the physical labs and the subscription. For anything else, write to support@hayasar.com.',
  link: { href: '#/contact', label: 'Talk to the team' },
};

export function findAnswer(question: string): Entry {
  const q = ` ${question.toLowerCase().replace(/[^a-z0-9ऀ-෿\s/-]/g, ' ')} `;
  let best: Entry | null = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE) {
    let score = 0;
    for (const key of entry.keys) {
      if (q.includes(` ${key} `) || q.includes(` ${key}`) || (key.length > 4 && q.includes(key))) {
        score += key.length > 4 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return best ?? FALLBACK;
}
