import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Trash2, Sparkles } from 'lucide-react';
import { Ghost } from '@/components/Ghost';
import { SITE, API } from '@/config/site';
import { PROJECTS } from '@/data/projectsData';
import { THESIS } from '@/data/research';

interface ChatMessage { role: 'user' | 'assistant'; content: string }

/** Used when the API is unreachable, so the widget is never a dead end. */
const FALLBACK_KB: Record<string, string> = {
  about:
    'S.M. Mehedy Kawser is a final-year B.Sc. Software Engineering student at Daffodil International University in Dhaka (graduating December 2026). He builds full-stack web apps and researches lightweight deepfake detection.',
  research:
    `His undergraduate thesis, ${THESIS.name}, is a 50.7K-parameter deepfake detector that reads four forensic cues instead of colour. It reached 0.997 mean AUC on unseen scenes after an audit removed a bitrate shortcut from the dataset. You can read all about it on ${THESIS.site.replace('https://', '')}.`,
  projects:
    `A few of his projects: Portfolio Maker (capstone SaaS), Sirr (end-to-end encrypted chat), Fard Vault (zero-knowledge password manager), LandTech fraud detection, Prohori (mobile-wallet scam shield) and the Numerical Analysis Workbench. ${PROJECTS.length} projects in total — see the Projects section.`,
  tech: 'His stack: React, Next.js, TypeScript, Node.js, MongoDB, PostgreSQL, Supabase, Python, Java, C/C++, PHP and Tailwind CSS. He deploys on Vercel, Netlify and Railway.',
  contact:
    `Reach Mehedy through the contact form at the bottom of the page, by email at ${SITE.email}, or on LinkedIn (linkedin.com/in/mehedyk). His CV is at the top of the page.`,
  default: "I can tell you about Mehedy's research, projects, skills, or how to get in touch. What would you like to know?",
};

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));
function fallback(query: string): string {
  const q = query.toLowerCase();
  if (has(q, ['research', 'thesis', 'deepfake', 'paper', 'forensic', 'model'])) return FALLBACK_KB.research;
  if (has(q, ['project', 'build', 'made', 'work'])) return FALLBACK_KB.projects;
  if (has(q, ['tech', 'stack', 'skill', 'language', 'framework'])) return FALLBACK_KB.tech;
  if (has(q, ['contact', 'email', 'reach', 'hire', 'connect'])) return FALLBACK_KB.contact;
  if (has(q, ['who', 'about', 'mehedy', 'kawser', 'tell'])) return FALLBACK_KB.about;
  return FALLBACK_KB.default;
}

const SUGGESTIONS = ['What is his thesis about?', 'Show me his projects', 'What is his tech stack?', 'How can I contact him?'];

export const ChatAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiOnline, setAiOnline] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    const userMsg: ChatMessage = { role: 'user', content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch(API.chat, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages.slice(-7), userMsg] }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = (await res.json()) as { reply?: string };
      setAiOnline(true);
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I could not answer that.' }]);
    } catch {
      setAiOnline(false);
      setMessages((prev) => [...prev, { role: 'assistant', content: fallback(msg) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* The ghost is just for fun; the fixed button below is the way into the chat. */}
      <Ghost open={open} />

      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.4 }}
            onClick={() => setOpen(true)}
            aria-label="Open chat"
            data-cursor-label="ask AI"
            className="ai-fab fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-primary pl-4 pr-5 font-medium text-primary-foreground shadow-xl"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm">Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[49] bg-black/40 sm:bg-transparent"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              role="dialog" aria-label="Chat with the portfolio assistant"
              className="fixed inset-x-3 bottom-3 z-50 flex h-[min(560px,80vh)] flex-col overflow-hidden rounded-2xl border border-border bg-background/95 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]"
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${aiOnline ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <span className="text-sm font-medium">{aiOnline ? 'AI Assistant' : 'Knowledge Base'}</span>
                </div>
                <div className="flex items-center gap-1">
                  {messages.length > 0 && (
                    <button type="button" onClick={() => setMessages([])} className="rounded p-1.5 text-muted-foreground hover:text-foreground" aria-label="Clear chat">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <button type="button" onClick={() => setOpen(false)} className="rounded p-1.5 text-muted-foreground hover:text-foreground" aria-label="Close chat">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
                {messages.length === 0 && (
                  <div className="space-y-4 py-4">
                    <p className="text-center text-sm text-muted-foreground">Ask about Mehedy’s research, projects or skills.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button
                          key={s} type="button" onClick={() => send(s)}
                          className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary/20"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md bg-muted'}`}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-1.5 px-1 text-muted-foreground" role="status" aria-label="Thinking">
                    {[0, 0.15, 0.3].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" style={{ animationDelay: `${d}s` }} />)}
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <form className="flex gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); void send(); }}>
                <input
                  ref={inputRef} aria-label="Message" maxLength={500} value={input}
                  onChange={(e) => setInput(e.target.value)} placeholder="Type a question…"
                  className="flex-1 rounded-xl border border-border bg-input/60 px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <button
                  type="submit" aria-label="Send message" disabled={loading || !input.trim()}
                  className="rounded-xl bg-primary p-2.5 text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
