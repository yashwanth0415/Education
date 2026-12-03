# Hayasar Edumetrix — Homepage

A cinematic, scroll-driven homepage for **Hayasar Edumetrix** built with **React + TypeScript** (Vite) and a **Node.js (Express + TypeScript)** server.

## Quick start

Requires **Node.js 20.19+** (Node 22 recommended).

```bash
npm install          # installs client + server (npm workspaces)
npm run dev          # client on http://localhost:5173, API on :8080 (proxied)
```

Production:

```bash
npm run build        # builds client (Vite) and server (tsc)
npm start            # serves everything on http://localhost:8080  (PORT=xxxx to change)
```

## What's inside

| Feature | Where |
|---|---|
| **Cinematic hero**: a professional research-lab frame from the brand film with a slow GSAP zoom-in, idle drift and scroll parallax; SplitText line-mask headline reveal | `client/src/components/Hero.tsx` |
| **Pinned pillar story** (GSAP ScrollTrigger): Learn → Experience → Perform panels wipe in with clip-path, scrub + snap, each with its own seamless looping clip cut from the brand film | `client/src/components/PillarStory.tsx`, `client/public/clips/` |
| **Closing scene**: the logo-reveal frame opens from a rounded inset to full-bleed with parallax | `client/src/components/Finale.tsx` |
| **Smooth scrolling**: Lenis driven by GSAP's ticker, synced with ScrollTrigger | `client/src/lib/scroll.ts` |
| Interactive sections: animated EduOS tutor conversation, VR run tracker, lab slot booking, journey progress line, count-ups, FAQ | `client/src/components/Sections.tsx` |
| **Ask EduOS** chat (streams answers; works offline with a bundled knowledge base) | `client/src/components/AskEduOS.tsx`, `POST /api/ask` |
| **Demo request form** with validation; requests are saved to `server/data/demo-requests.jsonl` | `client/src/components/Contact.tsx`, `POST /api/demo` |

Libraries: React 19, TypeScript, Vite, GSAP (ScrollTrigger, SplitText), Lenis, Express. Font: Poppins.

### API

- `GET /api/health`
- `POST /api/ask` `{ "message": "Which VR modules are ready?" }`
- `POST /api/demo` `{ name, email, phone?, role, interest }`

### Editing content

All copy lives in `client/src/data/content.ts` (pillar panels are `PILLARS`). Pillar clips live in `client/public/clips/` (`*-d.mp4` desktop, `*-m.mp4` phones).

### Notes

- "Ask EduOS" is a **preview**: answers are scripted from the Hayasar website content (`server/src/knowledge.ts`). Connect a real LLM later by replacing `findAnswer` in `POST /api/ask`.
- Demo requests are stored in a local JSONL file; connect email/CRM in `server/src/index.ts`.
- Respects `prefers-reduced-motion` (no smooth scroll, no scrubbed motion).
