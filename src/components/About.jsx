import React from 'react';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';
import { profile, education, toolStrip } from '../data/profile';
import { Reveal, SectionHeading, Icon } from './ui';

const PILLARS = [
  { icon: 'check', title: 'Measure it right', text: 'Metric definitions and attribution logic that every team can trust, audited against the raw data.' },
  { icon: 'bolt', title: 'Automate the routine', text: 'SQL pipelines, live dashboards and an AI analyst, so nobody rebuilds a report by hand.' },
  { icon: 'target', title: 'Drive the decision', text: 'Insights framed for the people who move budget: CPL, cost per visit, channel ROI.' },
];

const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-6 py-28">
    <SectionHeading eyebrow="01 · About" title="Analyst first, builder by habit" />

    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <Reveal className="space-y-5 text-lg leading-relaxed text-slate-300">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>

      <Reveal delay={0.1} className="glass p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
            <FaGraduationCap />
          </span>
          <div>
            <p className="font-semibold text-white">{education.degree}</p>
            <p className="text-sm text-slate-400">{education.school}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip">{education.period}</span>
          <span className="chip text-cyan-300">{education.score}</span>
        </div>
        <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-5 text-sm text-slate-400">
          <FaCertificate className="mt-0.5 shrink-0 text-cyan-300" />
          {education.certification}
        </div>
      </Reveal>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
      {PILLARS.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08} className="glass glass-hover p-6">
          <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Icon name={p.icon} />
          </span>
          <h3 className="mb-2 text-lg font-semibold text-white">{p.title}</h3>
          <p className="text-slate-400">{p.text}</p>
        </Reveal>
      ))}
    </div>

    {/* Tool marquee */}
    <div className="relative mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {[...toolStrip, ...toolStrip].map((t, i) => (
          <span key={`${t}-${i}`} className="chip whitespace-nowrap px-4 py-2 text-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default About;
