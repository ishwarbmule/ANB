import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, ShieldCheck, ArrowRight, ArrowUpRight, 
  Quote, Calendar, CheckCircle2, Terminal, UserCheck 
} from 'lucide-react';
import { COMPANY_INFO, HISTORICAL_MILESTONES } from '../data/companyData';

export const CeoPage = ({ setActivePage, onOpenApplyModal, onOpenEmployerModal }) => {
  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-stone-800 selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
      
      {/* PAGE HEADER & EXECUTIVE KEYNOTE */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Executive Portrait Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 sm:w-64 md:w-72 rounded-2xl overflow-hidden border border-[#e0d6c5] dark:border-white/10 bg-white dark:bg-zinc-950 p-2 shadow-md dark:shadow-2xl">
                <img 
                  src="/images/md.jpg" 
                  alt="D. Ashok Kumar - MD & CEO"
                  className="w-full h-auto object-cover rounded-xl"
                />
                <div className="p-3 text-center space-y-1">
                  <div className="font-bold text-stone-950 dark:text-white text-base font-display">D. Ashok Kumar</div>
                  <div className="font-mono text-[10px] text-blue-700 dark:text-blue-400 font-semibold">M.A., M.B.A., A.I., D.C.P.</div>
                  <div className="text-xs text-stone-500 dark:text-zinc-400">Managing Director & CEO</div>
                </div>
              </div>
            </div>

            {/* Keynote Message */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <span className="mono-tag text-stone-600 dark:text-zinc-400">
                EXECUTIVE DIRECTORATE // ADDRESS
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-tight">
                "Connecting Exceptional Indian Engineering Talent to the World's Most Demanding Mega-Projects."
              </h1>

              <div className="space-y-3 text-xs sm:text-sm md:text-base text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                <p>
                  "Since incorporating <strong>Anew Beginning HR Private Limited ( a n b )</strong> under the Companies Act 2013, our guiding principle has been unwavering: deliver an <em>Ultimate Staffing Experience</em> through absolute ethical transparency, rigorous technical trade testing, and cross-border agility."
                </p>
                <p>
                  "From our Corporate Headquarters in Chennai to our Overseas Desk in Pyeongtaek, South Korea, we have mobilized thousands of skilled Indian professionals to global mega-shipyards, high-voltage power networks, and advanced manufacturing lines across 6 continents."
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={onOpenEmployerModal}
                  className="px-5 sm:px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-xs uppercase tracking-wider transition-all font-display text-center shadow-md"
                >
                  Engage Executive Search Mandate
                </button>
                <button
                  onClick={() => onOpenApplyModal()}
                  className="px-5 sm:px-6 py-3 rounded-full bg-[#f0e9dc] hover:bg-[#e8decb] dark:bg-zinc-900 dark:hover:bg-zinc-800 text-stone-800 dark:text-zinc-200 font-mono text-xs uppercase tracking-wider border border-[#decfa8]/60 dark:border-white/10 transition-all text-center"
                >
                  SUBMIT_CV
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* HISTORICAL MILESTONE TIMELINE */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-stone-600 dark:text-zinc-400">
              CHRONOLOGY // 2016 - 2026+
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              A Decade of Cross-Border Growth
            </h2>
          </div>

          <div className="space-y-4">
            {HISTORICAL_MILESTONES.map((m, idx) => (
              <div key={idx} className="bento-card p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center">
                <div className="sm:col-span-3 font-mono">
                  <span className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white block font-display">
                    {m.year}
                  </span>
                  <span className="text-[10px] text-blue-700 dark:text-blue-400 uppercase tracking-wider font-semibold">
                    {m.title}
                  </span>
                </div>
                <div className="sm:col-span-9 text-xs sm:text-sm text-stone-600 dark:text-zinc-400 font-sans leading-relaxed">
                  {m.desc}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
