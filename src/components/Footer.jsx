import React from 'react';
import { ArrowUp, ArrowUpRight, Rocket } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Quote from './Quote';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { startup, quotes } = portfolioData;

  return (
    <footer className="glass border-x-0 border-b-0 rounded-none py-6 px-6 relative z-10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="pt-2 pb-5 border-b border-white/10">
          <Quote quote={quotes?.footer} />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {CURRENT_YEAR} Miraj Hossain. All rights reserved.
          </p>

          {startup && (
            <a
              href={startup.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${startup.name} website (opens in a new tab)`}
              className="group flex items-center justify-center gap-2 py-2 text-sm text-center text-gray-400 hover:text-white transition-colors"
            >
              <Rocket className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
              <span>
                Co-founder at <span className="text-[#A78BFA] group-hover:text-white font-semibold transition-colors">{startup.name}</span>, building with a crew of enthusiasts
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          )}

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group"
          >
            Back to top
            <div className="p-1.5 rounded-full bg-white/5 group-hover:bg-white/10 border border-white/5 transition-colors">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
