import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, Search, CheckCircle2, ArrowRight, ArrowUpRight, 
  Users, Award, Sparkles, ShieldCheck, Terminal, Target 
} from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/companyData';

export const DomesticPage = ({ setActivePage, onOpenApplyModal, onOpenEmployerModal }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSectors = INDUSTRY_SECTORS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#E91B27] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#E91B27] dark:text-[#F04C56] border-[#E91B27]/30 bg-red-50 dark:bg-red-500/5">
              INDIA_HEADHUNTING // 16+ PRACTICES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
                PAN-India Executive Search & Domestic Headhunting.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed">
                Retained and contingency search for C-Suite, Vice Presidents, Plant Heads, and specialized technical leads across 16+ core industrial and technology sectors in Chennai, Bengaluru, Mumbai, Delhi NCR, and Pune.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={onOpenEmployerModal}
                  className="px-6 py-3.5 rounded-full bg-[#E91B27] hover:bg-[#C7121D] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-1.5 shadow-lg shadow-red-500/25"
                >
                  <span>Initiate Search Mandate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenApplyModal()}
                  className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#f0e9dc] hover:bg-[#e8decb] dark:bg-zinc-900 dark:hover:bg-zinc-800 text-stone-800 dark:text-zinc-200 font-mono text-xs uppercase tracking-wider border border-[#decfa8]/60 dark:border-white/10 transition-all text-center"
                >
                  SUBMIT_SENIOR_PROFILE
                </button>
              </div>
            </div>

            {/* SLA Bento Card */}
            <div className="lg:col-span-4">
              <div className="bento-card p-4 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#E91B27]">
                <span className="text-stone-400 dark:text-zinc-500 block text-[10px] uppercase tracking-widest font-bold border-b border-[#e7e0d3] dark:border-white/[0.08] pb-2">
                  // SLA BENCHMARKS
                </span>

                <div className="space-y-2 text-stone-600 dark:text-zinc-300 font-mono">
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">SHORTLIST_TIME:</span>
                    <span className="text-[#E91B27] dark:text-[#F04C56] font-bold">48 - 72 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">ACCURACY_RATE:</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">96.4% First-Pass</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">GUARANTEE:</span>
                    <span className="text-stone-950 dark:text-white font-semibold">90-Day Free Replacement</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">REPOSITORIES:</span>
                    <span className="text-stone-950 dark:text-white">450k+ Active Profiles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 16+ SECTORS SEARCHABLE DIRECTORY */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div className="space-y-2">
              <span className="mono-tag text-[#E91B27] dark:text-[#F04C56] border-[#E91B27]/30">
                DIRECTORY // 16+ INDUSTRY PRACTICES
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
                Dedicated Domain Expertise
              </h2>
            </div>

            {/* Search Filter Input */}
            <div className="w-full md:w-72">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by sector..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#f4efe6] dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-xs font-mono text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#E91B27]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredSectors.map((sector) => (
              <div key={sector.id} className="bento-card p-5 sm:p-6 space-y-3 flex flex-col justify-between hover:border-l-4 hover:border-l-[#E91B27]">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-stone-400 dark:text-zinc-500 pb-2 border-b border-[#e7e0d3] dark:border-white/[0.06]">
                    <span>PRACTICE_0{sector.id}</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">● ACTIVE</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white font-display mt-2">
                    {sector.name}
                  </h3>

                  <p className="text-xs text-stone-600 dark:text-zinc-400 font-sans leading-relaxed mt-1">
                    {sector.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e7e0d3] dark:border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-stone-500">
                  <span>Chennai • BLR • MUM</span>
                  <button 
                    onClick={onOpenEmployerModal}
                    className="text-[#E91B27] dark:text-[#F04C56] font-bold hover:underline"
                  >
                    MANDATE →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
