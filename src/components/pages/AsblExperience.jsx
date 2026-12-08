/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaChevronDown } from 'react-icons/fa';
import {
  header,
  company,
  headlineStats,
  timeline,
  caseStudies,
  attributionJourney,
  gallery,
  skills,
  footnote,
} from '../../data/asblExperience';
import { Reveal, SectionHeading } from '../ui';

// Figures not yet approved for public release show (with a tag) only in local
// preview; the production build hides them. See src/data/asblExperience.js.
const isVisible = (approved) => approved || import.meta.env.DEV;
const ease = [0.22, 1, 0.36, 1];

const PendingTag = () => (
  <span className="ml-2 inline-block rounded-full bg-amber-400/90 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-ink-950">
    pending approval · preview only
  </span>
);

// ── Visual blocks ────────────────────────────────────────────────────────────

const Bar = ({ label, value, max, color, delay }) => (
  <div>
    <div className="mb-1 text-xs text-slate-400">{label}</div>
    <div className="h-3 overflow-hidden rounded-full bg-white/5">
      <motion.div
        className={`h-3 rounded-full ${color}`}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.max((value / max) * 100, 3)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease }}
      />
    </div>
  </div>
);

const CompareBars = ({ compare }) => {
  if (!isVisible(compare.approved)) return null;
  const max = Math.max(compare.before.value, compare.after.value);
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
      <p className="mb-3 text-sm font-medium text-slate-300">
        {compare.title}
        {!compare.approved && <PendingTag />}
      </p>
      <div className="space-y-3">
        <Bar label={`Before · ${compare.before.label}`} value={compare.before.value} max={max} color="bg-rose-400/80" delay={0} />
        <Bar label={`After · ${compare.after.label}`} value={compare.after.value} max={max} color="bg-gradient-to-r from-cyan-400 to-violet-500" delay={0.2} />
      </div>
      {compare.note && <p className="mt-2 text-xs text-slate-500">{compare.note}</p>}
    </div>
  );
};

const ExampleTable = ({ example }) => (
  <div className="overflow-x-auto rounded-xl border border-white/5 bg-white/[0.02] p-4">
    <p className="mb-3 text-sm font-medium text-slate-300">{example.title}</p>
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
          <th className="py-2 pr-3">When</th>
          <th className="py-2 pr-3">What happened</th>
          <th className="py-2 pr-3">Old logic</th>
          <th className="py-2">Fixed logic</th>
        </tr>
      </thead>
      <tbody>
        {example.rows.map((r) => (
          <tr key={r.when} className="border-b border-white/5 last:border-0">
            <td className="py-2 pr-3 text-slate-300">{r.when}</td>
            <td className="py-2 pr-3 text-slate-300">{r.event}</td>
            <td className="py-2 pr-3 text-rose-300">{r.old}</td>
            <td className="py-2 font-semibold text-cyan-300">{r.fixed}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AttributionDiagram = () => (
  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
    <p className="mb-4 text-sm font-medium text-slate-300">One buyer&apos;s journey: who gets the credit?</p>
    <ol className="relative ml-2 space-y-4 border-l border-cyan-400/40">
      {attributionJourney.map((j, i) => (
        <motion.li
          key={j.step}
          className="relative ml-5"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1, ease }}
        >
          <span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-ink-950" />
          <p className="text-sm text-slate-200">{j.step}</p>
          <p className="font-mono text-xs text-violet-300">credit → {j.credit}</p>
        </motion.li>
      ))}
    </ol>
  </div>
);

const FlowDiagram = ({ title, nodes }) => (
  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
    <p className="mb-3 text-sm font-medium text-slate-300">{title}</p>
    <div className="flex flex-col gap-2 text-xs sm:flex-row sm:flex-wrap sm:items-center">
      {nodes.map((n, i) => (
        <React.Fragment key={n}>
          <motion.div
            className="rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-3 py-2 text-center text-slate-200"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            {n}
          </motion.div>
          {i < nodes.length - 1 && <span className="self-center text-cyan-400 sm:rotate-0">→</span>}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const Diagram = ({ type }) => {
  if (type === 'attribution') return <AttributionDiagram />;
  if (type === 'ai')
    return (
      <FlowDiagram
        title="How it works"
        nodes={['Business question (plain English)', 'AI analyst', '25+ sub-agents · 45 skills · team rulebook', 'SQL warehouse / Metabase', 'Answer in minutes']}
      />
    );
  if (type === 'segmentation')
    return (
      <FlowDiagram
        title="Cohort logic"
        nodes={['Location', '× Preferred flat type', '× Budget', 'High-value audience → retarget', 'Low-intent → excluded']}
      />
    );
  return null;
};

// ── Case study card ──────────────────────────────────────────────────────────

const CaseCard = ({ cs, index }) => {
  const [open, setOpen] = useState(false);
  const showHeadline = cs.headline && isVisible(cs.headline.approved);
  return (
    <Reveal as="article" id={`case-${cs.id}`} className="glass flex flex-col p-6 md:p-7">
      <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Case {String(index + 1).padStart(2, '0')}</p>
      <h3 className="mt-1 text-xl font-bold text-white">{cs.title}</h3>

      {showHeadline && (
        <div className="mt-4">
          <span className="font-mono text-3xl font-bold text-gradient">{cs.headline.value}</span>
          <span className="ml-2 text-slate-400">{cs.headline.label}</span>
          {!cs.headline.approved && <PendingTag />}
        </div>
      )}

      <p className="mt-4 text-slate-300">
        <span className="font-semibold text-white">Problem. </span>
        {cs.problem}
      </p>

      <div className="mt-5 space-y-4">
        {cs.compares?.filter(Boolean).map((c) => <CompareBars key={c.title} compare={c} />)}
        {cs.example && <ExampleTable example={cs.example} />}
        {cs.diagram && <Diagram type={cs.diagram} />}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-slate-300">
              <p>
                <span className="font-semibold text-white">Root cause. </span>
                {cs.rootCause}
              </p>
              <div>
                <p className="mb-2 font-semibold text-white">What I did</p>
                <ul className="space-y-2">
                  {cs.fix.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                <span className="font-semibold text-white">Impact. </span>
                {cs.impact}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {cs.tools.map((t) => (
                  <span key={t} className="chip font-mono text-cyan-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        aria-expanded={open}
      >
        {open ? 'Show less' : 'Root cause, fix & impact'}
        <FaChevronDown className={`text-xs transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
    </Reveal>
  );
};

// ── Page ─────────────────────────────────────────────────────────────────────

const AsblExperience = () => {
  const stats = headlineStats.filter((s) => s && isVisible(s.approved));
  const core = caseStudies.filter((c) => c.group === 'core');
  const more = caseStudies.filter((c) => c.group === 'more');

  return (
    <main className="relative pt-32">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem]" />
      <div className="mx-auto max-w-6xl px-6">
        <Link to="/#experience" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
          <FaArrowLeft /> Back to portfolio
        </Link>

        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-14 mt-8"
        >
          <p className="font-mono text-sm text-cyan-300">Experience · {header.period}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white md:text-6xl">{header.company}</h1>
          <p className="mt-3 text-xl text-gradient md:text-2xl">{header.role}</p>
          <p className="mt-1 text-slate-500">{header.location}</p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{header.summary}</p>
        </motion.section>

        {/* Headline numbers */}
        <Reveal className="mb-24 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="glass p-5 text-center">
              <div className="font-mono text-xl font-bold text-white md:text-2xl">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
              {!s.approved && <PendingTag />}
            </div>
          ))}
        </Reveal>

        {/* Company + funnel */}
        <section className="mb-24">
          <SectionHeading eyebrow="The business" title="Every rupee of marketing, traced to a buyer" />
          <Reveal className="mb-10 max-w-3xl space-y-3 text-lg text-slate-300">
            {company.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <p className="mb-4 text-sm text-slate-500">The buyer journey I measure. Click a stage to see what I fixed.</p>
          <div className="flex flex-col items-stretch gap-2 md:flex-row">
            {company.funnel.map((f, i) => (
              <React.Fragment key={f.stage}>
                <motion.a
                  href={`#case-${f.caseId}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease }}
                  className="glass glass-hover flex-1 p-4 text-center"
                  style={{ backgroundColor: `rgba(34, 211, 238, ${0.12 - i * 0.02})` }}
                >
                  <div className="font-semibold text-white">{f.stage}</div>
                  <div className="text-xs text-slate-400">{f.note}</div>
                </motion.a>
                {i < company.funnel.length - 1 && (
                  <span className="self-center text-cyan-400 md:rotate-0 rotate-90">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-24">
          <SectionHeading eyebrow="Timeline" title="My work, month by month" />
          <ol className="relative ml-2 space-y-8 border-l border-white/10">
            {timeline.map((t, i) => (
              <motion.li
                key={t.when}
                className="relative ml-8"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease }}
              >
                <span className="absolute -left-[39px] top-1 h-4 w-4 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 ring-4 ring-ink-950" />
                <p className="font-mono text-sm text-cyan-300">{t.when}</p>
                <p className="mt-1 text-lg font-semibold text-white">{t.title}</p>
                <p className="mt-1 max-w-3xl text-slate-400">{t.text}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* Core case studies */}
        <section className="mb-24">
          <SectionHeading
            eyebrow="Case studies"
            title="Making the numbers right"
            subtitle="Each metric below was wrong in a way that changed decisions. Here is what was wrong, why, and how I fixed it."
          />
          <div className="grid items-start gap-6 lg:grid-cols-2">
            {core.map((cs, i) => (
              <CaseCard key={cs.id} cs={cs} index={i} />
            ))}
          </div>
        </section>

        {/* More work */}
        <section className="mb-24">
          <SectionHeading eyebrow="Beyond reporting" title="Automation, product & marketing analytics" />
          <div className="grid items-start gap-6 lg:grid-cols-3">
            {more.map((cs, i) => (
              <CaseCard key={cs.id} cs={cs} index={core.length + i} />
            ))}
          </div>
        </section>

        {/* Gallery (hidden until masked media is added) */}
        {gallery.length > 0 && (
          <section className="mb-24">
            <SectionHeading eyebrow="Dashboards" title="A look inside (values masked)" />
            <div className="grid gap-6 md:grid-cols-2">
              {gallery.map((g) => (
                <Reveal key={g.caption} as="figure" className="glass overflow-hidden p-3">
                  {g.type === 'video' ? (
                    <video src={g.src} className="w-full rounded-lg" autoPlay muted loop playsInline preload="none" />
                  ) : (
                    <img src={g.src} alt={g.caption} loading="lazy" className="w-full rounded-lg" />
                  )}
                  <figcaption className="mt-3 text-sm text-slate-400">{g.caption}</figcaption>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        <section className="mb-16">
          <SectionHeading eyebrow="Skills" title="What this work shows" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.05} className="glass p-5">
                <h3 className="mb-3 font-semibold text-white">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <p className="pb-16 text-xs text-slate-500">{footnote}</p>
      </div>
    </main>
  );
};

export default AsblExperience;
