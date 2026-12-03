import express, { type Request, type Response, type NextFunction } from 'express';
import compression from 'compression';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { findAnswer } from './knowledge.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const CLIENT_DIST = path.resolve(__dirname, '../../client/dist');
const DATA_DIR = path.resolve(__dirname, '../data');

const app = express();
app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '16kb' }));

/* Basic security headers */
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

/* Tiny in-memory rate limiter for the API */
const hits = new Map<string, { count: number; reset: number }>();
function rateLimit(max: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.reset < now) {
      hits.set(key, { count: 1, reset: now + windowMs });
      return next();
    }
    if (++entry.count > max) {
      res.status(429).json({ ok: false, error: 'Too many requests, please try again in a minute.' });
      return;
    }
    next();
  };
}

/* ---------------- API ---------------- */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'hayasar-edumetrix', time: new Date().toISOString() });
});

app.post('/api/ask', rateLimit(30, 60_000), (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 500) : '';
  if (!message) {
    res.status(400).json({ ok: false, error: 'Please type a question.' });
    return;
  }
  const entry = findAnswer(message);
  res.json({ ok: true, answer: entry.answer, link: entry.link ?? null });
});

const ROLES = ['Student', 'College / University', 'Researcher', 'Job seeker', 'Faculty member'];
const INTERESTS = ['All three pillars', 'EduOS AI tutor', 'VR instrument modules', 'Physical lab training'];

app.post('/api/demo', rateLimit(5, 60_000), async (req, res) => {
  const b = req.body ?? {};
  const name = String(b.name ?? '').trim().slice(0, 120);
  const email = String(b.email ?? '').trim().slice(0, 160);
  const phone = String(b.phone ?? '').trim().slice(0, 30);
  const role = String(b.role ?? '');
  const interest = String(b.interest ?? '');

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && !/^[+\d][\d\s-]{6,}$/.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (!ROLES.includes(role)) errors.role = 'Please choose who you are.';
  if (!INTERESTS.includes(interest)) errors.interest = 'Please choose what you are interested in.';
  if (Object.keys(errors).length) {
    res.status(422).json({ ok: false, errors });
    return;
  }

  const record = { id: randomUUID(), receivedAt: new Date().toISOString(), name, email, phone, role, interest };
  try {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    await fs.promises.appendFile(path.join(DATA_DIR, 'demo-requests.jsonl'), JSON.stringify(record) + '\n');
  } catch (err) {
    console.error('Could not store demo request', err);
    res.status(500).json({ ok: false, error: 'We could not save your request. Please email support@hayasar.com.' });
    return;
  }
  console.log(`New demo request from ${name} (${role}, ${interest})`);
  res.status(201).json({ ok: true, id: record.id });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' });
});

/* ---------------- Static client ---------------- */
if (fs.existsSync(CLIENT_DIST)) {
  app.use(
    '/frames',
    express.static(path.join(CLIENT_DIST, 'frames'), { maxAge: '365d', immutable: true }),
  );
  app.use(
    '/assets',
    express.static(path.join(CLIENT_DIST, 'assets'), { maxAge: '365d', immutable: true }),
  );
  app.use(express.static(CLIENT_DIST, { maxAge: '1h', index: false }));
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res
      .type('text')
      .send('Client build not found. Run "npm run build" in the project root, or "npm run dev" for development.');
  });
}

app.listen(PORT, () => {
  console.log(`Hayasar Edumetrix server running on http://localhost:${PORT}`);
});
