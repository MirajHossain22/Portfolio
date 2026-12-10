import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, Briefcase, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Quote from '../components/Quote';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6 relative z-10 min-h-screen overflow-x-clip">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 sm:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience, Education & Research</h2>
          <Quote quote={portfolioData.quotes?.experience} />
        </motion.div>
        
        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#2563EB] to-transparent md:-translate-x-1/2 rounded-full opacity-50 z-0"></div>
          
          {/* Experience Entries */}
          {portfolioData.experience?.map((exp) => (
            <div key={exp.id} className="relative flex flex-col items-center w-full mb-16">
              {/* Center Dot for Experience */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#7C3AED] shadow-[0_0_15px_#7C3AED] transform -translate-x-[7px] md:-translate-x-1/2 mt-8 md:mt-0 z-10"></div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full pl-12 md:pl-0 flex justify-center"
              >
                <div className="glass p-6 sm:p-8 md:p-10 hover:-translate-y-1 transition-transform duration-300 relative group max-w-3xl w-full border border-white/10 hover:border-[#7C3AED]/50 shadow-xl">
                  {/* Purple Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/0 to-[#7C3AED]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                  <div className="relative flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-6 h-6 text-[#A78BFA]" />
                      <h3 className="text-xl font-bold text-white">Experience</h3>
                    </div>
                    <span className="label-mono flex items-center gap-1.5 text-purple-300 bg-purple-950/70 border border-purple-500/40 px-3 py-1 rounded-md font-semibold shadow-sm self-start md:self-auto">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="relative text-lg md:text-xl text-white mb-4 font-bold leading-snug">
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

                  <p className="relative text-gray-200 leading-relaxed font-normal text-sm md:text-base mb-4 border-l-2 border-[#7C3AED] pl-4 py-1">
                    {exp.summary}
                  </p>

                  <ul className="relative space-y-2">
                    {exp.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className="text-gray-300 text-sm md:text-base flex items-start gap-2.5">
                        <span className="text-[#00e5ff] mt-0.5 shrink-0" aria-hidden="true">▹</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          ))}

          {/* Education Entries */}
          {portfolioData.education.map((edu, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div key={edu.id} className={`relative flex flex-col md:flex-row items-start md:items-center w-full mb-16 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Glowing Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#FF9FFC] shadow-[0_0_15px_#FF9FFC] transform -translate-x-[7px] md:-translate-x-1/2 mt-8 md:mt-0 z-10"></div>
                
                {/* Empty Space for Desktop Alignment */}
                <div className="hidden md:block md:w-[45%]"></div>
                
                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                  className={`w-full pl-12 md:pl-0 md:w-[45%] ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}
                >
                  <div className={`glass p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 relative group overflow-hidden border border-white/10 hover:border-white/25 shadow-xl ${isLeft ? 'md:text-right' : 'text-left'}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    
                    <div className={`flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{edu.degree}</h3>
                      <span className="label-mono flex items-center justify-center gap-1.5 text-purple-300 bg-purple-950/70 border border-purple-500/40 px-3 py-1 rounded-md shrink-0 font-semibold shadow-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>
                    
                    <h4 className={`text-lg text-white/90 mb-3 font-semibold flex items-center gap-2 ${isLeft ? 'md:justify-end md:flex-row-reverse' : ''}`}>
                      <GraduationCap className="w-5 h-5 text-blue-400" />
                      {edu.institution}
                    </h4>
                    
                    <p className="text-gray-200 leading-relaxed font-normal text-sm md:text-base">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
          
          {/* Publication Entry */}
          <div className="relative flex flex-col items-center w-full mt-24">
             {/* Center Dot for Publication */}
             <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#0D9488] shadow-[0_0_15px_#0D9488] transform -translate-x-[7px] md:-translate-x-1/2 mt-8 md:mt-0 z-10"></div>
             
             {/* Center Card */}
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.6 }}
               className="w-full pl-12 md:pl-0 flex justify-center"
             >
               <div className="glass p-6 sm:p-8 md:p-10 hover:-translate-y-1 transition-transform duration-300 relative group max-w-3xl w-full border border-white/10 hover:border-[#0D9488]/40 shadow-xl">
                 {/* Teal Glow */}
                 <div className="absolute inset-0 bg-gradient-to-br from-[#0D9488]/0 to-[#0D9488]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                 
                 <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-6 h-6 text-[#0D9488]" />
                      <h3 className="text-xl font-bold text-white">Publication</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="label-mono flex items-center gap-1.5 text-gray-200 bg-black/40 px-3 py-1 rounded-md border border-white/20 font-semibold shadow-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {portfolioData.publications[0].date}
                      </span>
                      <span className="label-mono flex items-center gap-1.5 text-gray-200 bg-black/40 px-3 py-1 rounded-md border border-white/20 font-semibold shadow-sm">
                        <MapPin className="w-3.5 h-3.5" />
                        {portfolioData.publications[0].location}
                      </span>
                    </div>
                 </div>
                 
                 <h4 className="text-lg md:text-xl text-white mb-4 font-bold leading-snug">
                   "{portfolioData.publications[0].title}"
                 </h4>
                 
                 <p className="text-teal-300 font-medium italic mb-4 border-l-2 border-[#0D9488] pl-4 py-1">
                   Published in: {portfolioData.publications[0].conference}
                 </p>
                 <p className="text-gray-200 leading-relaxed font-normal text-sm md:text-base">
                   {portfolioData.publications[0].description}
                 </p>
               </div>
             </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
