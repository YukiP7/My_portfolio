import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import profileImage from '../assets/images/profileImg.png';
import { profile, heroStats } from '../data/profile';
import { CountUp } from './ui';

const ease = [0.22, 1, 0.36, 1];

// Decorative sparkline (illustrative shape, not real data).
const LINE = 'M0,70 C30,62 45,66 70,52 C95,38 110,48 135,34 C160,20 175,28 200,14 C215,6 230,10 240,4';

const Hero = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.rotating.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.15fr_0.85fr]">
        {/* Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="chip mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Data Analyst @ ASBL · Revenue Growth & Performance Marketing
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">{profile.name.split(' ')[0]}</span>.
            <br />
            I make data <span className="text-gradient">decision-ready</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-lg text-slate-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 flex h-8 items-center gap-2 font-mono text-cyan-300"
          >
            <span className="text-slate-500">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={profile.rotating[i]}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
              >
                {profile.rotating[i]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link to="/experience/asbl" className="btn-primary">
              See my work at ASBL <FaArrowRight />
            </Link>
            <a href={profile.resume} download="Yukti_Garg_Resume.pdf" className="btn-ghost">
              <FaDownload /> Resume
            </a>
            <span className="flex items-center gap-2 text-sm text-slate-500">
              <FaMapMarkerAlt /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-cyan-400/25 to-violet-500/25 blur-3xl" />
          <div className="rounded-[2rem] bg-gradient-to-br from-cyan-400 to-violet-500 p-[2px]">
            <img
              src={profileImage}
              alt={profile.name}
              className="aspect-square w-full rounded-[calc(2rem-2px)] bg-ink-900 object-cover"
            />
          </div>

          {/* Floating KPI card */}
          <div className="glass absolute -left-8 top-8 hidden animate-float px-4 py-3 sm:block">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Report time</p>
            <p className="font-mono text-lg font-bold text-white">
              2–3 days <span className="text-cyan-300">→ 2–3 min</span>
            </p>
          </div>

          {/* Floating sparkline card */}
          <div
            className="glass absolute -bottom-6 -right-6 hidden w-56 animate-float p-4 sm:block"
            style={{ animationDelay: '1.5s' }}
          >
            <p className="mb-2 text-[11px] uppercase tracking-wider text-slate-400">Query speed-up</p>
            <svg viewBox="0 0 240 80" className="h-14 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="spark" x1="0" x2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <motion.path
                d={LINE}
                fill="none"
                stroke="url(#spark)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.8, ease: 'easeInOut' }}
              />
            </svg>
            <p className="font-mono text-xl font-bold text-white">9.4x</p>
          </div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="mx-auto mt-24 max-w-6xl px-6">
        <div className="glass grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
          {heroStats.map((s) => (
            <div key={s.label} className="p-6 text-center">
              <p className="text-3xl font-bold text-white md:text-4xl">
                <CountUp to={s.count} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
