import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, FileText, Presentation, ScrollText, FlaskConical } from 'lucide-react';
import { THESIS, OTHER_RESEARCH } from '@/data/research';
import { useTranslation } from '@/hooks/useTranslation';

const DOC_ICONS = [FileText, Presentation, ScrollText];

export const Research = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const { t } = useTranslation();
  const show = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  return (
    <section id="research" ref={ref} className="relative py-24 overflow-hidden" aria-labelledby="research-title">
      <div className="container mx-auto px-4 max-w-6xl" data-theme-animate>
        <motion.header {...show()} className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t('research.kicker')}</p>
            <h2 id="research-title" className="mt-3 text-4xl md:text-6xl font-heading tracking-tight">
              {t('research.title')}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground text-lg leading-relaxed">{t('research.subtitle')}</p>
          </div>
          <a
            href={THESIS.site} target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-primary/40 px-5 py-2.5 font-mono text-sm transition-colors hover:bg-primary hover:text-primary-foreground md:self-end"
          >
            {t('research.visitSite')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.header>

        {/* ── Featured: the thesis ── */}
        <motion.article
          {...show(0.1)}
          className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-6 sm:p-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-xs text-muted-foreground">{THESIS.kind}</p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl leading-tight">
                <span className="text-primary">{THESIS.name}</span>
                <span className="text-muted-foreground"> — </span>
                <em className="font-serif italic">{THESIS.title}</em>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{THESIS.supervisor}</p>
              <p className="mt-6 text-base leading-relaxed text-foreground/85">{THESIS.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Forensic cues">
                {THESIS.cues.map((c) => (
                  <li key={c} className="rounded-full border border-primary/30 px-3 py-1 font-mono text-xs">{c}</li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-2 gap-3 self-start">
              {THESIS.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="rounded-2xl border border-border bg-background/60 p-4"
                >
                  <dd className="font-heading text-3xl sm:text-4xl tracking-tight text-primary">{m.value}</dd>
                  <dt className="mt-1 text-sm font-medium">{m.label}</dt>
                  {m.hint && <p className="mt-0.5 text-xs text-muted-foreground">{m.hint}</p>}
                </motion.div>
              ))}
            </dl>
          </div>

          {/* Findings */}
          <ol className="relative mt-10 grid gap-4 md:grid-cols-3">
            {THESIS.findings.map((f, i) => (
              <li key={f.title} className="rounded-2xl border border-border p-5">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h4 className="mt-2 font-heading text-lg">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </li>
            ))}
          </ol>

          {/* Pipeline */}
          <div className="relative mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{t('research.pipeline')}</p>
            <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3">
              {THESIS.pipeline.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-lg bg-muted px-3 py-1.5 font-mono text-xs">
                    <span className="text-primary">0{i}</span> {step}
                  </span>
                  {i < THESIS.pipeline.length - 1 && <span aria-hidden="true" className="h-px w-5 bg-primary/40" />}
                </li>
              ))}
            </ol>
          </div>

          {/* Documents */}
          <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
            {THESIS.docs.map((d, i) => {
              const Icon = DOC_ICONS[i] ?? FileText;
              return (
                <a
                  key={d.label} href={d.href} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-background/50 p-4 transition-colors hover:border-primary"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{d.label} <span className="font-mono text-xs text-muted-foreground">PDF</span></span>
                    <span className="block truncate text-xs text-muted-foreground">{d.note}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </motion.article>

        {/* ── Other research ── */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {OTHER_RESEARCH.map((r, i) => (
            <motion.article key={r.title} {...show(0.2 + i * 0.1)} className="rounded-3xl border border-border bg-card/40 p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs text-primary">
                <FlaskConical className="h-4 w-4" aria-hidden="true" /> {r.status}
              </div>
              <h3 className="mt-3 font-heading text-xl">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((tag) => <li key={tag} className="rounded-md bg-muted px-2 py-1 font-mono text-[11px]">{tag}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
