/* eslint-disable react/prop-types */
import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import {
  FaRobot, FaBolt, FaChartBar, FaCheckCircle, FaFilter, FaBullseye,
  FaDatabase, FaPython, FaFileExcel, FaBrain, FaLayerGroup,
} from 'react-icons/fa';

const ICONS = {
  robot: FaRobot,
  bolt: FaBolt,
  chart: FaChartBar,
  check: FaCheckCircle,
  funnel: FaFilter,
  target: FaBullseye,
  database: FaDatabase,
  python: FaPython,
  excel: FaFileExcel,
  brain: FaBrain,
  layers: FaLayerGroup,
};

export function Icon({ name, className = '' }) {
  const C = ICONS[name] || FaLayerGroup;
  return <C className={className} aria-hidden="true" />;
}

// Fade + rise into view, once. Smooth spring-like ease.
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', id }) {
  const M = motion[as] || motion.div;
  return (
    <M
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-cyan-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}

// Animated number that counts up when scrolled into view.
export function CountUp({ to, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}
