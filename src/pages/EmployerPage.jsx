import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, ShieldCheck, CheckCircle2, ArrowRight, ArrowUpRight, 
  Users, Award, Sparkles, Terminal, FileText, Send 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const EmployerPage = ({ setActivePage, onOpenEmployerModal }) => {
  const valueProps = [
    {
      code: "PILLAR_01",
      title: "100% MEA & Emigration Law Compliance",
      desc: "Licensed under Ministry of External Affairs (RC No. B-2204/TN/COM/100/5/10559/2024), safeguarding enterprise clients against legal vulnerabilities, fraudulent agents, and regulatory audits.",
      color: "border-l-[#0E75C6]",
      tagColor: "text-[#0E75C6] dark:text-[#3894DB]"
    },
    {
      code: "PILLAR_02",
      title: "Technical Trade Testing & Skill Verification",
      desc: "Every candidate passes rigorous hands-on testing in certified trade centers (AWS/CSWIP welding, GIS electrical testing, CNC programming) before client review.",
      color: "border-l-[#E91B27]",
      tagColor: "text-[#E91B27] dark:text-[#F04C56]"
    },
    {
      code: "PILLAR_03",
      title: "Rapid Turnkey Mobilization (30-45 Days)",
      desc: "Comprehensive e-Migrate clearance, GAMCA medicals, visa processing, and pre-departure cultural training for instant on-site productivity.",
      color: "border-l-[#FDD504]",
      tagColor: "text-amber-700 dark:text-[#FDD504]"
    },
    {
      code: "PILLAR_04",
      title: "90-Day Unconditional Replacement Guarantee",
      desc: "Complete placement assurance. If any deployed professional fails to meet performance benchmarks within 90 days, we mobilize a qualified replacement at zero additional cost.",
      color: "border-l-[#0E75C6]",
      tagColor: "text-[#0E75C6] dark:text-[#3894DB]"
    }
  ];

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              ENTERPRISE // TALENT REQUISITIONS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
                Global Workforce Infrastructure for Enterprise & EPC Conglomerates.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed">
                Streamline your domestic and overseas engineering requisitions through an institutional partner trusted by Samsung Heavy Industries, Hanwha Ocean, GS O&M, and Al Babtain.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={onOpenEmployerModal}
                  className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/25"
                >
                  <span>Submit Enterprise Talent RFP</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Statutory Trust Card */}
            <div className="lg:col-span-4">
              <div className="bento-card p-4 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#0E75C6]">
                <span className="text-stone-400 dark:text-zinc-500 block text-[10px] uppercase tracking-widest font-bold border-b border-[#e7e0d3] dark:border-white/[0.08] pb-2">
                  // ENTERPRISE GUARANTEES
                </span>

                <div className="space-y-2 text-stone-600 dark:text-zinc-300 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">CAPACITY:</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">100+ Turnkey (MEA)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">EXPERIENCE:</span>
                    <span className="text-stone-950 dark:text-white">10+ Years Sourcing</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">LOCATIONS:</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">India & South Korea</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4 VALUE PILLARS */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              VALUE // CORPORATE ASSURANCES
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              Why Global Industry Leaders Partner with ANB
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {valueProps.map((p, idx) => (
              <div key={idx} className={`bento-card p-5 sm:p-7 space-y-3 border-l-4 ${p.color}`}>
                <span className={`font-mono text-xs font-bold block ${p.tagColor}`}>
                  {p.code}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-display">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
