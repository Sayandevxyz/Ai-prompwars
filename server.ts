// ============================================================
// server.ts
// Express 5 Backend Gateway for ScamShield AI
// Enforces OWASP Top 10, CWE-209 safe error handling,
// SHA-256 LRU cache (100-entries), rate limiting, and server-side AI
// ============================================================

import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { insightCache, hashPayload, pruneCache } from './server/cache';
import {
  validateChannel,
  validatePersona,
  validateScamContent,
  validateUrlInput,
  sanitizeText,
} from './server/validators';
import { helmetMiddleware, corsMiddleware, aiRateLimiter, safeErrorHandler } from './server/middleware';
import { getAiScamAnalysis, getScamAdvisoryText } from './server/aiService';
import { getAiUrlInspection } from './server/urlAiService';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

// 1. Defensive Middleware Chain
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '15kb' }));

// 2. Health Endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: Date.now(),
    cacheEntries: insightCache.size,
  });
});

// 3. AI Scam Content Analysis Endpoint
app.post('/api/analyze-scam', aiRateLimiter, async (req: Request, res: Response) => {
  const { content, contentType = 'message', persona, language = 'en' } = req.body;
  const cleanContent = validateScamContent(content);
  if (!cleanContent) {
    return res.status(400).json({ error: 'Valid suspicious text, email, offer, or message (min 6 chars) is required.' });
  }
  if (!validatePersona(persona)) {
    return res.status(400).json({ error: 'Invalid user protection persona payload.' });
  }

  const cleanType = sanitizeText(contentType, 30) || 'message';
  const cleanLang = sanitizeText(language, 10) || 'en';
  const cacheKey = hashPayload({ type: 'scam', cleanContent, cleanType, personaId: persona.id, cleanLang });

  if (insightCache.has(cacheKey)) {
    return res.status(200).json(insightCache.get(cacheKey)!.data);
  }

  const result = await getAiScamAnalysis(cleanContent, cleanType, persona, cleanLang);
  pruneCache();
  insightCache.set(cacheKey, { data: result, cachedAt: Date.now() });
  return res.status(200).json(result);
});

// 4. AI Link & Website Inspector Endpoint
app.post('/api/inspect-url', aiRateLimiter, async (req: Request, res: Response) => {
  const { url, claimedBrand = '', channel, language = 'en' } = req.body;
  const cleanUrl = validateUrlInput(url);

  if (!cleanUrl) {
    return res.status(400).json({ error: 'A valid URL or domain (min 4 chars) is required for inspection.' });
  }
  if (!validateChannel(channel)) {
    return res.status(400).json({ error: 'Invalid threat channel telemetry payload.' });
  }

  const cleanBrand = sanitizeText(claimedBrand, 80);
  const cleanLang = sanitizeText(language, 10) || 'en';
  const cacheKey = hashPayload({ type: 'url', cleanUrl, cleanBrand, channelId: channel.channelId, cleanLang });

  if (insightCache.has(cacheKey)) {
    return res.status(200).json(insightCache.get(cacheKey)!.data);
  }

  const report = await getAiUrlInspection(cleanUrl, cleanBrand, channel, cleanLang);
  pruneCache();
  insightCache.set(cacheKey, { data: report, cachedAt: Date.now() });
  return res.status(200).json(report);
});

// 5. Multilingual Community Scam Advisory Endpoint
app.post('/api/scam-advisory', aiRateLimiter, async (req: Request, res: Response) => {
  const { channel, language = 'en' } = req.body;
  if (!validateChannel(channel)) {
    return res.status(400).json({ error: 'Invalid threat channel telemetry payload.' });
  }

  const cleanLang = sanitizeText(language, 10) || 'en';
  const cacheKey = hashPayload({ type: 'advisory', channelId: channel.channelId, riskIndex: channel.riskIndex, cleanLang });

  if (insightCache.has(cacheKey)) {
    return res.status(200).json({ advisory: insightCache.get(cacheKey)!.data });
  }

  const advisory = await getScamAdvisoryText(channel, cleanLang);
  pruneCache();
  insightCache.set(cacheKey, { data: advisory, cachedAt: Date.now() });
  return res.status(200).json({ advisory });
});

// 6. Static Assets & Express 5 Named Splat Fallback
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*splat', (_req: Request, res: Response) => {
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.status(200).send('ScamShield AI Backend Running. Build frontend with `npm run build` to serve SPA.');
    }
  });
});

// 7. Safe Error Handler
app.use(safeErrorHandler);

// 8. Server Listener
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[ScamShield AI] Backend listening on port ${PORT}`);
  });
}

export { insightCache, hashPayload, aiRateLimiter };
