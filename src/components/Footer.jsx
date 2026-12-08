import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from 'react-icons/fa';
import { profile } from '../data/profile';

const Footer = () => (
  <footer className="border-t border-white/10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
      <p className="text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Data Analyst
      </p>
      <div className="flex items-center gap-5 text-slate-400">
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-white">
          <FaGithub />
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
          <FaLinkedin />
        </a>
        <a href={profile.links.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="transition hover:text-white">
          <FaTwitter />
        </a>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-cyan-400/50 hover:text-white"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
