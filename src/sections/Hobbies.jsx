import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

// Reuses the Skills card styles (see :is(#skills, #hobbies) rules in index.css).
export default function Hobbies() {
  return (
    <section id="hobbies" className="py-16 sm:py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#00e5ff] font-mono text-xs uppercase tracking-[0.25em] mb-3 block font-bold [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
            When I'm not coding
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Beyond the Code</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioData.hobbies.map((hobby, index) => (
            <HobbyCard key={hobby.id} hobby={hobby} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HobbyCard({ hobby, index }) {
  const [isActivated, setIsActivated] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-frame !min-h-[400px]"
    >
      <div className="card-body">
        <div className="grid-overlay" aria-hidden="true" />

        <header className="header">
          <span className="system-tag">{hobby.tag}</span>
          <p className="main-title">
            {hobby.titleMain} <b>{hobby.titleBold}</b>
          </p>
        </header>

        <div className="text-4xl mb-4" aria-hidden="true">{hobby.emoji}</div>

        <p className="description">{hobby.description}</p>

        <div className="skill-chips">
          {hobby.chips.map((chip, i) => (
            <span key={i} className="skill-chip">{chip}</span>
          ))}
        </div>

        <div className="btn-container">
          <button
            type="button"
            onClick={() => setIsActivated(!isActivated)}
            aria-pressed={isActivated}
            className={`action-btn ${isActivated ? 'active' : ''}`}
            style={isActivated ? { background: hobby.accent } : undefined}
          >
            <span aria-live="polite">{isActivated ? hobby.btnActive : hobby.btnLabel}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
