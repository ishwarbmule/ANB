import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, ShieldCheck, CheckCircle2, ArrowRight, ArrowUpRight, 
  FileText, Lock, Sparkles, Terminal, Filter, MapPin 
} from 'lucide-react';
import { CURRENT_JOB_VACANCIES } from '../data/companyData';

export const JobSeekerPage = ({ setActivePage, onOpenApplyModal }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const filteredJobs = CURRENT_JOB_VACANCIES.filter(j => {
    const matchesSearch = j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || 
                        (filterType === 'OVERSEAS' && j.type.includes('Overseas')) ||
                        (filterType === 'DOMESTIC' && j.type.includes('Domestic'));
    return matchesSearch && matchesType;
  });

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              CANDIDATE // CAREER ADVISORY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
                Verified Career Opportunities with Global Industry Leaders.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed">
                Connect directly with Ministry of External Affairs-cleared overseas deployments and premier domestic executive search mandates across South Korea, Middle East, and PAN-India.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={() => onOpenApplyModal()}
                  className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/25"
                >
                  <span>Submit Candidate Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Candidate Assurances Card */}
            <div className="lg:col-span-4">
              <div className="bento-card p-4 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#E91B27]">
                <span className="text-stone-400 dark:text-zinc-500 block text-[10px] uppercase tracking-widest font-bold border-b border-[#e7e0d3] dark:border-white/[0.08] pb-2">
                  // CANDIDATE PROTECTION
                </span>

                <div className="space-y-2 text-stone-600 dark:text-zinc-300 font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#0E75C6] dark:text-[#3894DB] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Zero Illegal Surcharges</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E91B27]" />
                    <span>Direct MEA e-Migrate Verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-[#FDD504]" />
                    <span>Free Pre-Departure Orientation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SEARCHABLE JOBS BOARD */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls Row */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between mb-8 sm:mb-12 gap-4">
            
            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                onClick={() => setFilterType('ALL')}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                  filterType === 'ALL'
                    ? 'bg-[#0E75C6] text-white font-bold shadow-md shadow-blue-500/20'
                    : 'bg-[#f4efe6] dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] border border-[#e0d6c5] dark:border-white/10'
                }`}
              >
                ALL_VACANCIES ({CURRENT_JOB_VACANCIES.length})
              </button>
              <button
                onClick={() => setFilterType('OVERSEAS')}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                  filterType === 'OVERSEAS'
                    ? 'bg-[#0E75C6] text-white font-bold shadow-md shadow-blue-500/20'
                    : 'bg-[#f4efe6] dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] border border-[#e0d6c5] dark:border-white/10'
                }`}
              >
                OVERSEAS_MEA
              </button>
              <button
                onClick={() => setFilterType('DOMESTIC')}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                  filterType === 'DOMESTIC'
                    ? 'bg-[#E91B27] text-white font-bold shadow-md shadow-red-500/20'
                    : 'bg-[#f4efe6] dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-[#E91B27] border border-[#e0d6c5] dark:border-white/10'
                }`}
              >
                DOMESTIC_INDIA
              </button>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-72">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by role or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#f4efe6] dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-xs font-mono text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
            </div>

          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bento-card p-5 sm:p-7 flex flex-col justify-between space-y-4 sm:space-y-5 hover:border-l-4 hover:border-l-[#0E75C6]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/20 bg-blue-50 dark:bg-blue-500/5">
                      {job.sector}
                    </span>
                    <span className="font-mono text-xs text-stone-500">
                      {job.id}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-display">
                    {job.title}
                  </h3>

                  <div className="p-3.5 rounded-xl bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-stone-500">LOCATION:</span>
                      <span className="text-stone-800 dark:text-zinc-200">{job.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">EXPERIENCE:</span>
                      <span className="text-stone-800 dark:text-zinc-200">{job.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">COMPENSATION:</span>
                      <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">{job.salary}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-[#f4efe6] dark:bg-zinc-900 border border-[#e2d8c7] dark:border-white/[0.08] text-[11px] font-mono text-stone-700 dark:text-zinc-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs">
                  <span className="text-stone-500 truncate mr-2">DIRECT DESK: jobs@anbhr.com</span>
                  <button
                    onClick={() => onOpenApplyModal(job)}
                    className="px-4 py-2 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center gap-1 shadow-sm shrink-0"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
