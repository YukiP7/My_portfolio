import React from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/profile';
import { Reveal, SectionHeading, Icon } from './ui';

const Skills = () => (
  <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
    <SectionHeading
      eyebrow="04 · Skills"
      title="The toolkit"
      subtitle="Used every day on real business data, not just in tutorials."
    />

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((g, gi) => (
        <Reveal key={g.title} delay={gi * 0.06} className="glass glass-hover p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
              <Icon name={g.icon} />
            </span>
            <h3 className="text-lg font-semibold text-white">{g.title}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {g.items.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.04 }}
                className="chip transition hover:border-cyan-400/50 hover:text-white"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Skills;
