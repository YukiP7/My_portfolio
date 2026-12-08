/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaTimes, FaArrowRight, FaChartLine, FaBrain, FaDatabase } from 'react-icons/fa';
import { projects } from '../data/profile';
import { SectionHeading } from './ui';

const FILTERS = ['All', 'Analytics & BI', 'Machine Learning', 'SQL'];
const COVER_ICON = { 'Analytics & BI': FaChartLine, 'Machine Learning': FaBrain, SQL: FaDatabase };
const ease = [0.22, 1, 0.36, 1];

const Cover = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
      />
    );
  }
  const C = COVER_ICON[project.category] || FaChartLine;
  return (
    <div className="grid-bg relative grid h-full w-full place-items-center bg-gradient-to-br from-cyan-500/20 via-ink-900 to-violet-500/20">
      <C className="text-5xl text-white/70 transition duration-700 group-hover:scale-110" />
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const d = project.details;
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-ink-900 shadow-2xl"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-slate-200 hover:text-white"
          aria-label="Close"
        >
          <FaTimes />
        </button>
        <div className="group h-56 overflow-hidden border-b border-white/10">
          <Cover project={project} />
        </div>
        <div className="p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">{project.category}</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{project.title}</h3>

          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-slate-500">Problem</p>
              <p className="text-slate-300">{d.problem}</p>
            </div>
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-5 py-4 text-center">
              <p className="font-mono text-3xl font-bold text-white">{project.metric.value}</p>
              <p className="text-xs text-slate-400">{project.metric.label}</p>
            </div>
          </div>

          <p className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">Approach</p>
          <ul className="space-y-2">
            {d.approach.map((a) => (
              <li key={a} className="flex gap-3 text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                {a}
              </li>
            ))}
          </ul>

          <p className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">Key insights</p>
          <ul className="space-y-2">
            {d.insights.map((a) => (
              <li key={a} className="flex gap-3 text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
                <FaGithub /> View code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="03 · Projects"
        title="Selected analytics projects"
        subtitle="From dashboards to machine learning: each one starts with a business question."
      />

      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative isolate rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f ? 'text-ink-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="project-filter"
                className="absolute inset-0 -z-10 rounded-full bg-cyan-400"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.button
              layout
              key={p.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease }}
              onClick={() => setSelected(p)}
              className="glass glass-hover group flex flex-col overflow-hidden text-left"
            >
              <div className="relative h-44 overflow-hidden border-b border-white/10">
                <Cover project={p} />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] text-cyan-200 backdrop-blur">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-400">{p.summary}</p>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-2xl font-bold text-white">{p.metric.value}</p>
                    <p className="text-xs text-slate-500">{p.metric.label}</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-cyan-300 transition group-hover:gap-2">
                    Details <FaArrowRight className="text-xs" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
