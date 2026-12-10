import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, Briefcase, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Quote from '../components/Quote';

// Accent per kind of entry: node ring, glow, icon and chip colours.
const ACCENTS = {
  experience: { color: '#A78BFA', ring: 'rgba(124,58,237,0.9)', glow: 'rgba(124,58,237,0.45)', chip: 'text-purple-200 bg-purple-950/70 border-purple-500/40', hover: 'hover:border-[#7C3AED]/60' },
  education: { color: '#FF9FFC', ring: 'rgba(255,159,252,0.85)', glow: 'rgba(255,159,252,0.35)', chip: 'text-pink-200 bg-pink-950/60 border-pink-400/40', hover: 'hover:border-[#FF9FFC]/50' },
  research: { color: '#2DD4BF', ring: 'rgba(13,148,136,0.95)', glow: 'rgba(13,148,136,0.45)', chip: 'text-teal-200 bg-teal-950/60 border-teal-500/40', hover: 'hover:border-[#0D9488]/60' },
};

// Group label that sits on the rail ("Experience", "Education", "Research").
function GroupLabel({ children, accent }) {
  return (
    <div className="relative pl-14 md:pl-20 mb-5">
      <span
        className="absolute left-[20px] md:left-[28px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
        style={{ background: accent.color, boxShadow: `0 0 0 4px #0A0A0F, 0 0 12px ${accent.glow}` }}
        aria-hidden="true"
      />
      <h3
        className="label-mono !text-[11px] !tracking-[0.3em] inline-block px-3 py-1 rounded-full bg-black/55 border border-white/10 backdrop-blur-sm"
        style={{ color: accent.color }}
      >
        {children}
      </h3>
    </div>
  );
}

// One timeline entry: icon node centred on the rail + glass card to the right.
function TimelineItem({ icon: Icon, accent, children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative pl-14 md:pl-20 pb-8 md:pb-10">
      {/* Node */}
      <motion.div
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-60px 0px' }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
        className="absolute left-0 top-5 md:top-6 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-[#0D0D16]"
        style={{ border: `2px solid ${accent.ring}`, boxShadow: `0 0 0 5px #0A0A0F, 0 0 22px ${accent.glow}` }}
        aria-hidden="true"
      >
        <Icon className="w-4 h-4 md:w-6 md:h-6" style={{ color: accent.color }} strokeWidth={2} />
      </motion.div>

      {/* Connector from node to card */}
      <div
        className="absolute top-[39px] md:top-[51px] left-10 md:left-14 w-4 md:w-6 h-[2px] rounded-full"
        style={{ background: `linear-gradient(90deg, ${accent.ring}, transparent)` }}
        aria-hidden="true"
      />

      {/* Card */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px 0px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: delay + 0.05 }}
        className={`glass relative group p-5 sm:p-6 md:p-7 rounded-2xl border border-white/10 ${accent.hover} shadow-xl transition-[transform,border-color] duration-300 hover:-translate-y-1`}
      >
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `linear-gradient(135deg, transparent 40%, ${accent.glow.replace(/[\d.]+\)$/, '0.12)')})` }}
          aria-hidden="true"
        />
        <div className="relative">{children}</div>
      </motion.div>
    </div>
  );
}

function DateChip({ accent, icon: Icon = Calendar, children }) {
  return (
    <span className={`label-mono inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border shrink-0 ${accent.chip}`}>
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function Education() {
  const { experience = [], education = [], publications = [] } = portfolioData;

  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6 relative z-10 min-h-screen overflow-x-clip">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 sm:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience, Education & Research</h2>
          <Quote quote={portfolioData.quotes?.experience} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Rail: runs through the centre of every node */}
          <div
            className="absolute left-[19px] md:left-[27px] top-2 bottom-8 w-[2px] rounded-full bg-gradient-to-b from-[#7C3AED] via-[#FF9FFC] to-[#0D9488] opacity-60"
            aria-hidden="true"
          />

          {/* Experience */}
          {experience.length > 0 && (
            <>
              <GroupLabel accent={ACCENTS.experience}>Experience</GroupLabel>
              {experience.map((exp) => (
                <TimelineItem key={exp.id} icon={Briefcase} accent={ACCENTS.experience}>
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-3">
                    <h4 className="text-lg md:text-xl text-white font-bold leading-snug">
                      {exp.role},{' '}
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${exp.company} website (opens in a new tab)`}
                        className="inline-flex items-center gap-1.5 text-[#A78BFA] hover:text-white transition-colors"
                      >
                        {exp.company}
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </h4>
                    <DateChip accent={ACCENTS.experience}>{exp.period}</DateChip>
                  </div>

                  <p className="text-gray-200 leading-relaxed text-sm md:text-base mb-4">{exp.summary}</p>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className="text-gray-300 text-sm md:text-base flex items-start gap-2.5">
                        <span className="text-[#00e5ff] mt-0.5 shrink-0" aria-hidden="true">▹</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </TimelineItem>
              ))}
            </>
          )}

          {/* Education */}
          <div className="mt-4 md:mt-6">
            <GroupLabel accent={ACCENTS.education}>Education</GroupLabel>
            {education.map((edu, index) => (
              <TimelineItem key={edu.id} icon={GraduationCap} accent={ACCENTS.education} delay={index * 0.05}>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-2">
                  <h4 className="text-lg md:text-2xl font-bold text-white tracking-tight leading-snug">{edu.degree}</h4>
                  <DateChip accent={ACCENTS.education}>{edu.period}</DateChip>
                </div>
                <p className="text-white/90 font-semibold mb-3">{edu.institution}</p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">{edu.details}</p>
              </TimelineItem>
            ))}
          </div>

          {/* Research */}
          {publications.length > 0 && (
            <div className="mt-4 md:mt-6">
              <GroupLabel accent={ACCENTS.research}>Research</GroupLabel>
              {publications.map((pub) => (
                <TimelineItem key={pub.id} icon={BookOpen} accent={ACCENTS.research}>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="label-mono text-teal-300">Publication</span>
                    <span className="text-white/20" aria-hidden="true">·</span>
                    <DateChip accent={ACCENTS.research}>{pub.date}</DateChip>
                    <DateChip accent={ACCENTS.research} icon={MapPin}>{pub.location}</DateChip>
                  </div>
                  <h4 className="text-lg md:text-xl text-white mb-3 font-bold leading-snug">“{pub.title}”</h4>
                  <p className="text-teal-300 font-medium italic mb-3 border-l-2 border-[#0D9488] pl-4 py-1 text-sm md:text-base">
                    Published in: {pub.conference}
                  </p>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">{pub.description}</p>
                </TimelineItem>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
