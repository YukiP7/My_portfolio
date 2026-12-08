import React from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa';
import { profile } from '../data/profile';
import { Reveal } from './ui';

const CARDS = [
  { icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'yukti-garg', href: profile.links.linkedin, external: true },
  { icon: FaGithub, label: 'GitHub', value: 'YukiP7', href: profile.links.github, external: true },
];

const Contact = () => (
  <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
    <Reveal className="glass relative overflow-hidden p-8 md:p-14">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative">
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-cyan-400">05 · Contact</p>
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
          Have data that needs to <span className="text-gradient">drive a decision</span>?
        </h2>
        <p className="mt-4 max-w-xl text-lg text-slate-400">
          I&apos;m happy to talk about analytics roles, projects or ideas. The fastest way to reach me is email.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Say hello <FaArrowRight />
          </a>
          <a href={profile.resume} download="Yukti_Garg_Resume.pdf" className="btn-ghost">
            <FaDownload /> Download resume
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ icon: I, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300 transition group-hover:scale-110">
                <I />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                <span className="block truncate text-sm font-medium text-slate-200">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  </section>
);

export default Contact;
