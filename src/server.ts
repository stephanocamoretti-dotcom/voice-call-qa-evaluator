import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { evaluateVoiceCall } from './engine/geminiEvaluator.js';
import type { CallEvaluationRequest } from './schemas/qaScorecard.js';

const app = new Hono();

app.get('/health', (c) =>
  c.json({
    status: 'ok',
    service: 'voice-call-qa-evaluator',
    model: process.env.GEMINI_QA_MODEL ?? 'gemini-4-argon',
  })
);

app.post('/v1/evaluate-call', async (c) => {
  const body = (await c.req.json()) as CallEvaluationRequest;
  if (!body?.callId || !Array.isArray(body?.transcript) || body.transcript.length === 0) {
    return c.json({ error: 'callId and non-empty transcript array are required.' }, 400);
  }

  const result = await evaluateVoiceCall(
    body,
    process.env.GEMINI_API_KEY || undefined,
    process.env.GEMINI_QA_MODEL ?? 'gemini-4-argon'
  );

  return c.json(result);
});

const port = Number(process.env.PORT ?? 8790);
serve({ fetch: app.fetch, port }, () => {
  console.log(`[voice-call-qa-evaluator] listening on http://localhost:${port}`);
});
