import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, ShieldCheck, ExternalLink, CheckCircle2, ArrowRight, 
  ArrowUpRight, Building2, Quote, Terminal 
} from 'lucide-react';
import { APPRECIATION_LETTERS } from '../data/companyData';

export const AppreciationPage = ({ onOpenAppreciationModal, onOpenEmployerModal }) => {
  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              ENDORSEMENTS // CLIENT APPRECIATION LETTERS
            </span>
          </div>

          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
              Official Letters of Commendation & Performance Testimonials.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 font-normal leading-relaxed">
              Direct commendation letters from multinational EPCs, shipyard management, and global engineering enterprises recognizing ANB HR's rapid technical mobilization and exceptional talent quality.
            </p>
          </div>

        </div>
      </section>

      {/* APPRECIATION LETTERS GALLERY */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {APPRECIATION_LETTERS.map((letter) => (
              <div
                key={letter.id}
                onClick={() => onOpenAppreciationModal(letter)}
                className="bento-card p-5 sm:p-7 cursor-pointer group flex flex-col justify-between space-y-5 border-l-4 border-l-[#0E75C6]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/20 bg-blue-50 dark:bg-blue-500/5">
                      {letter.partner}
                    </span>
                    <span className="font-mono text-xs text-stone-500">
                      ID: #{letter.id}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display group-hover:text-[#0E75C6] transition-colors">
                    {letter.company}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 font-sans leading-relaxed">
                    {letter.title}
                  </p>

                  {/* Letter Scan Thumbnail */}
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/[0.08] relative p-2 flex items-center justify-center">
                    <img
                      src={letter.file}
                      alt={letter.company}
                      className="max-h-full max-w-full object-contain rounded group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-stone-900/60 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs font-mono font-bold text-white uppercase px-4 py-2 rounded-full bg-[#0E75C6] shadow-md flex items-center gap-1.5">
                        <span>OPEN FULL LETTER</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs text-stone-500">
                  <span>100% Verified Document</span>
                  <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold group-hover:underline">
                    INSPECT DOCUMENT →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Trigger */}
          <div className="mt-14 sm:mt-16 text-center">
            <div className="bento-card p-6 sm:p-10 max-w-3xl mx-auto space-y-4 border-t-4 border-t-[#0E75C6]">
              <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display">
                Partner with a Proven Technical Workforce Leader
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 max-w-md mx-auto">
                Join multinational leaders who rely on ANB HR for mission-critical project staffing.
              </p>
              <button
                onClick={onOpenEmployerModal}
                className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider font-display shadow-lg shadow-blue-500/25 inline-flex items-center gap-1.5"
              >
                <span>Engage Technical Workforce</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
