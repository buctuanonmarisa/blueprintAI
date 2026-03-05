import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import { buildSystemPrompt, buildUserPrompt } from '../application/buildPrompt.js';
import { streamAnalysis } from '../infrastructure/claudeClient.js';
import type { SSEPayload } from '../domain/types.js';

const bodySchema = z.object({
  requirements: z.string().min(10, 'Requirements must be at least 10 characters').max(10000),
});

export const analyzeRouter = Router();

function sendSSE(res: Response, event: SSEPayload): void {
  res.write(`data: ${JSON.stringify(event)}\n\n`);
}

analyzeRouter.post('/analyze', async (req: Request, res: Response) => {
  // Validate input
  const parsed = bodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.errors[0]?.message ?? 'Invalid input' });
    return;
  }

  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  try {
    sendSSE(res, { type: 'status', payload: { message: 'Analyzing requirements with Claude AI...' } });

    const fullText = await streamAnalysis(
      buildSystemPrompt(),
      buildUserPrompt(parsed.data.requirements),
      (chunk) => sendSSE(res, { type: 'chunk', payload: { text: chunk } }),
    );

    // Strip markdown fences if present
    const cleaned = fullText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .trim();

    const result = JSON.parse(cleaned);
    sendSSE(res, { type: 'result', payload: { data: result } });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Analysis failed. Please try again.';
    sendSSE(res, { type: 'error', payload: { message } });
  } finally {
    res.write('data: [DONE]\n\n');
    res.end();
  }
});
