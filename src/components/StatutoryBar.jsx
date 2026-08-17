import React from 'react';
import { ShieldCheck, Award, Phone, Mail, Globe, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const StatutoryBar = () => {
  return (
    <div className="bg-[#f4efe6] dark:bg-[#050505] border-b border-[#e7e0d3] dark:border-white/[0.07] text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 font-mono transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
        
        {/* Left Badges with ANB Tri-Color Harmony */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* MEA RC with ANB Crimson Red Pulse & Royal Blue Badge */}
          <div className="flex items-center gap-1.5 bg-[#0E75C6]/10 dark:bg-[#0E75C6]/20 px-2.5 py-0.5 rounded-full border border-[#0E75C6]/30 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#E91B27] animate-pulse shrink-0" />
            <span className="text-stone-700 dark:text-zinc-300 font-semibold">MEA_RC:</span>
            <strong className="text-[#0E75C6] dark:text-[#3894DB] font-bold">{COMPANY_INFO.meaRcNo}</strong>
          </div>

          <span className="text-stone-300 dark:text-zinc-700 hidden md:inline">/</span>
          
          {/* CIN with Neutral High-Contrast */}
          <div className="hidden md:flex items-center gap-1 text-stone-600 dark:text-zinc-400 whitespace-nowrap">
            <span>CIN:</span>
            <strong className="text-stone-900 dark:text-zinc-200">{COMPANY_INFO.cin}</strong>
          </div>

          <span className="text-stone-300 dark:text-zinc-700 hidden lg:inline">/</span>
          
          {/* ISO with ANB Golden Yellow Accent */}
          <div className="hidden lg:flex items-center gap-1 bg-[#FDD504]/15 px-2 py-0.5 rounded-full border border-[#D4B202]/30 text-stone-800 dark:text-[#FDD504] whitespace-nowrap">
            <Sparkles className="w-3 h-3 text-[#D4B202] dark:text-[#FDD504]" />
            <span>ISO:</span>
            <strong className="font-bold">9001:2015 QMS</strong>
          </div>
        </div>

        {/* Right Info */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-[10px] sm:text-[11px] uppercase tracking-wider ml-auto">
          <span className="hidden xl:inline text-stone-400 dark:text-zinc-500">HQ: CHENNAI • DESK: S. KOREA</span>
          
          <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-stone-800 dark:text-zinc-300 hover:text-[#0E75C6] dark:hover:text-[#3894DB] transition-colors whitespace-nowrap font-medium flex items-center gap-1">
            <Phone className="w-3 h-3 text-[#0E75C6]" />
            <span className="hidden sm:inline">TEL: </span>{COMPANY_INFO.phonePrimary}
          </a>

          <a href={`mailto:${COMPANY_INFO.emailJobs}`} className="text-[#0E75C6] dark:text-[#3894DB] hover:underline hidden sm:inline whitespace-nowrap font-bold flex items-center gap-1">
            <Mail className="w-3 h-3 text-[#E91B27]" />
            {COMPANY_INFO.emailJobs}
          </a>
        </div>

      </div>
    </div>
  );
};
