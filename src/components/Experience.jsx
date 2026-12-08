import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import { experience } from '../data/profile';
import { caseStudies } from '../data/asblExperience';
import { Reveal, SectionHeading, Icon } from './ui';

const Experience = () => (
  <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
    <SectionHeading
      eyebrow="02 · Experience"
      title="Where I've made an impact"
      subtitle="Real business problems, measurable outcomes."
    />

    <div className="relative border-l border-white/10 pl-8 md:pl-12">
      {experience.map((job) => (
        <div key={job.company} className="relative">
          <span className="absolute -left-[41px] top-2 grid h-5 w-5 place-items-center rounded-full bg-cyan-400 ring-4 ring-ink-950 md:-left-[57px]">
            <span className="h-2 w-2 rounded-full bg-ink-950" />
          </span>

          <Reveal className="glass p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 font-mono text-sm text-cyan-300">
                  <FaBriefcase /> {job.period}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">{job.role}</h3>
                <p className="mt-1 text-slate-400">
                  {job.company} ·{' '}
                  <span className="inline-flex items-center gap-1">
                    <FaMapMarkerAlt className="text-xs" /> {job.location}
                  </span>
                </p>
              </div>
              <Link to={job.link} className="btn-primary text-sm">
                Full case studies <FaArrowRight />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {job.highlights.map((h, i) => (
                <Reveal
                  key={h.title}
                  delay={i * 0.05}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-cyan-400/30"
                >
                  <Icon name={h.icon} className="mb-3 text-xl text-cyan-300" />
                  <p className="mb-1 font-semibold text-white">{h.title}</p>
                  <p className="text-sm leading-relaxed text-slate-400">{h.text}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-3 text-sm font-medium text-slate-400">Case studies inside:</p>
              <div className="flex flex-wrap gap-2">
                {caseStudies.map((c) => (
                  <Link
                    key={c.id}
                    to={`${job.link}#case-${c.id}`}
                    className="chip transition hover:border-cyan-400/50 hover:text-white"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((s) => (
                  <span key={s} className="chip font-mono text-cyan-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
