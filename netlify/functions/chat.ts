import { SYSTEM_PROMPT } from './_lib/persona';
import { clientIp, cleanText, json, originOk, rateLimited, readJson } from './_lib/http';

// llama-3.3-70b-versatile was shut down by Groq on 16 Aug 2026 — that is why the chat returned 502.
// Tried in order; set GROQ_MODEL in Netlify to put your own choice first.
const MODELS = [process.env.GROQ_MODEL, 'openai/gpt-oss-120b', 'qwen/qwen3.6-27b', 'openai/gpt-oss-20b']
  .filter((m, i, a): m is string => !!m && a.indexOf(m) === i);
const MAX_TURNS = 8;          // how much history we forward
const MAX_CHARS = 600;        // per message
const MAX_BODY = 12_000;      // bytes

/** Proxy to Groq: adds the system prompt server-side and returns only the reply text. */
export default async (request: Request): Promise<Response> => {
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' }, { Allow: 'POST' });
  if (!originOk(request)) return json(403, { error: 'Forbidden' });
  if (rateLimited(`chat:${clientIp(request)}`, 15, 10 * 60_000)) return json(429, { error: 'Too many messages — try again in a few minutes.' });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return json(503, { error: 'Chat is not configured' });

  const body = await readJson(request, MAX_BODY);
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return json(400, { error: 'Invalid request' });

  const history: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    const role = (m as { role?: unknown })?.role;
    const content = cleanText((m as { content?: unknown })?.content, 1, MAX_CHARS);
    if ((role !== 'user' && role !== 'assistant') || content === null) return json(400, { error: 'Invalid message' });
    history.push({ role, content });
  }
  if (history[history.length - 1].role !== 'user') return json(400, { error: 'Invalid request' });

  const messages = [{ role: 'system', content: SYSTEM_PROMPT }, ...history];
  for (const model of MODELS) {
    try {
      const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages,
          max_completion_tokens: 900,
          temperature: 0.6,
          // gpt-oss models think first; keep it short and never send the reasoning to the visitor.
          ...(model.startsWith('openai/') ? { reasoning_effort: 'low', include_reasoning: false } : {}),
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (upstream.status === 401 || upstream.status === 403) {
        console.error('groq auth failed — check GROQ_API_KEY', upstream.status);
        return json(502, { error: 'The assistant is unavailable right now.' });
      }
      if (!upstream.ok) {
        console.error('groq upstream status', model, upstream.status);
        continue; // model retired, rate-limited or rejected a parameter: try the next one
      }
      const data = (await upstream.json()) as { choices?: { message?: { content?: string } }[] };
      const reply = data.choices?.[0]?.message?.content?.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      if (reply) return json(200, { reply });
    } catch (err) {
      console.error('chat error', model, err instanceof Error ? err.message : err);
    }
  }
  return json(502, { error: 'The assistant is unavailable right now.' });
};
