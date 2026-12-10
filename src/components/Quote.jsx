import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Short motivational quote, styled to match the site's mono/cyan accents.
export default function Quote({ quote, className = '' }) {
  const reduceMotion = useReducedMotion();
  if (!quote) return null;

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className={`w-fit max-w-xl mx-auto text-center px-5 py-3 rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 ${className}`}
    >
      <blockquote className="text-gray-200 italic text-base sm:text-lg leading-relaxed">
        <span className="text-[#00e5ff] not-italic font-bold mr-1" aria-hidden="true">“</span>
        {quote.text}
        <span className="text-[#00e5ff] not-italic font-bold ml-1" aria-hidden="true">”</span>
      </blockquote>
      <figcaption className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#00e5ff]/80">
        — {quote.author}
      </figcaption>
    </motion.figure>
  );
}
