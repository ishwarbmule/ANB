import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Globe2, ShieldCheck, ArrowRight, ArrowUpRight, 
  Cpu, Zap, Factory, CheckCircle2, Terminal, BarChart3, Plane 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const ImportExportAIPage = ({ setActivePage, onOpenEmployerModal }) => {
  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              DGFT_IEC // 0416928561 • APPLIED AI
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
                Global Trade Infrastructure & Applied Industrial Artificial Intelligence.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed">
                Empowering cross-border heavy manufacturing and trade with registered Directorate General of Foreign Trade (DGFT) customs facilitation and state-of-the-art predictive machine learning models.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={onOpenEmployerModal}
                  className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/25"
                >
                  <span>Request AI / Trade Mandate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Specs Bento Card */}
            <div className="lg:col-span-4">
              <div className="bento-card p-4 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#FDD504]">
                <span className="text-stone-400 dark:text-zinc-500 block text-[10px] uppercase tracking-widest font-bold border-b border-[#e7e0d3] dark:border-white/[0.08] pb-2">
                  // TRADE CREDENTIALS
                </span>

                <div className="space-y-2 text-stone-600 dark:text-zinc-300 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">DGFT_IEC:</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">{COMPANY_INFO.iec}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">GSTIN_TAX:</span>
                    <span className="text-stone-950 dark:text-white">{COMPANY_INFO.gstin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">TRADE_LANES:</span>
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">6 Continents</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">AI_PLATFORMS:</span>
                    <span className="text-amber-600 dark:text-[#FDD504] font-semibold">Vision QA + Predictive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3 CORE USE-CASES */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              DEPLOYED_SOLUTIONS // INDUSTRIAL USE-CASES
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              Applied Artificial Intelligence in Manufacturing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            
            <div className="bento-card p-5 sm:p-7 space-y-3 border-l-4 border-l-[#0E75C6]">
              <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB]">[01 // PREDICTIVE]</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-display">
                Turbine & CNC Predictive Maintenance
              </h3>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
                Real-time acoustic and vibrational sensor telemetry processed with custom LSTM models, reducing unpredicted heavy machine downtime by up to 35%.
              </p>
            </div>

            <div className="bento-card p-5 sm:p-7 space-y-3 border-l-4 border-l-[#E91B27]">
              <span className="mono-tag text-[#E91B27] dark:text-[#F04C56]">[02 // COMPUTER_VISION]</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-display">
                Automated Optical Inspection (AOI)
              </h3>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
                High-speed micro-defect detection in semiconductor wafer fab and precision automotive casting lines with 99.8% first-pass accuracy.
              </p>
            </div>

            <div className="bento-card p-5 sm:p-7 space-y-3 border-l-4 border-l-[#FDD504]">
              <span className="mono-tag text-amber-700 dark:text-[#FDD504]">[03 // LOGISTICS]</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-display">
                Global Trade & Customs Orchestration
              </h3>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
                Automated harmonized system (HS) code assignment, multi-currency tariff optimization, and cross-border container tracking for India-Korea corridors.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
