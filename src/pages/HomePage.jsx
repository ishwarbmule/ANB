import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Building2, Sparkles, ShieldCheck, Award, ArrowRight, 
  ArrowUpRight, CheckCircle2, Users, FileText, ChevronRight, Phone, Mail, 
  Briefcase, Quote, ExternalLink, HelpCircle, Terminal, Cpu, Anchor, Flame, Wrench 
} from 'lucide-react';
import { COMPANY_INFO, KEY_STATS, TESTIMONIALS, INDUSTRY_SECTORS, FAQ_LIST, CURRENT_JOB_VACANCIES } from '../data/companyData';
import { ClientMarquee } from '../components/ClientMarquee';

export const HomePage = ({ setActivePage, onOpenApplyModal, onOpenEmployerModal, onOpenAppreciationModal }) => {
  const [activeConsoleTab, setActiveConsoleTab] = useState('korea');

  const navigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const consoleTabs = {
    korea: {
      tag: "SOUTH KOREA // SHIPBUILDING & HIGH-TECH",
      title: "Heavy Offshore, Shipyards & Semiconductor Hub",
      location: "Geoje Island • Ulsan • Busan • Pyeongtaek",
      partners: "Samsung Heavy Industries, Hanwha E&C, Hyundai Electric, GS O&M, Seoul Semiconductor",
      metrics: "3,800+ Engineers Mobilized",
      disciplines: ["Naval Architecture", "Hull QA/QC", "Optoelectronics Cleanroom", "GIS Switchgear Testing"],
      image: "/images/overseas-employment.jpg",
      brandClass: "text-[#0E75C6] dark:text-[#3894DB]"
    },
    gcc: {
      tag: "GCC & MIDDLE EAST // POWER & EPC",
      title: "High Voltage Transmission & Substation Infrastructure",
      location: "Saudi Arabia (Riyadh, Al Khobar) • UAE • Qatar",
      partners: "Al Babtain Contracting Co., Heavy Industrial EPCs",
      metrics: "2,900+ Technical Specialists",
      disciplines: ["380kV Substation Engineers", "Commissioning Leads", "Offshore Piping", "HSE Managers"],
      image: "/images/overseas8.jpg",
      brandClass: "text-[#E91B27] dark:text-[#F04C56]"
    },
    domestic: {
      tag: "INDIA // PAN-INDIA EXECUTIVE SEARCH",
      title: "C-Suite & Technical Leadership across 16+ Sectors",
      location: "Chennai HQ • Mumbai • Bengaluru • Delhi NCR • Pune",
      partners: "Tier-1 Automotive Suppliers, EPC Conglomerates, Pharma & IT Houses",
      metrics: "4,500+ Domestic Placements",
      disciplines: ["Plant Operations Heads", "EV Powertrain Leads", "Supply Chain Directors", "Cloud Architects"],
      image: "/images/domestic-employment.jpg",
      brandClass: "text-[#0E75C6] dark:text-[#3894DB]"
    },
    trade_ai: {
      tag: "GLOBAL TRADE & AI // COMMERCE & APPLIED AI",
      title: "DGFT Trade Logistics & Manufacturing Predictive AI",
      location: "Connecting 6 Continents • India & Korea Data Pipelines",
      partners: "Ministry of Commerce (IEC 0416928561), Aerospace & Defense Clients",
      metrics: "6 Continents Network",
      disciplines: ["Customs Logistics", "Predictive Machine Maintenance", "Automated Optical Inspection", "Aerospace Systems"],
      image: "/images/import-export-ai.jpg",
      brandClass: "text-amber-600 dark:text-[#FDD504]"
    }
  };

  const activeData = consoleTabs[activeConsoleTab];

  return (
    <div className="relative min-h-screen bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* HERO SECTION */}
      <section className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Pill Tag with Brand Colors */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-[#f4efe6] dark:bg-zinc-900/80 border border-[#0E75C6]/30 text-[10px] sm:text-xs font-mono text-stone-800 dark:text-zinc-200 shadow-sm max-w-full truncate">
              <span className="w-2 h-2 rounded-full bg-[#E91B27] animate-pulse shrink-0" />
              <span className="font-semibold text-[#0E75C6] dark:text-[#3894DB] truncate">MEA_LICENSED // RC NO: {COMPANY_INFO.meaRcNo}</span>
              <span className="text-stone-300 dark:text-zinc-600 hidden sm:inline">•</span>
              <span className="text-stone-500 dark:text-zinc-400 hidden sm:inline">VALID TO 2029</span>
            </div>
          </div>

          {/* Main Hero Headline */}
          <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-950 dark:text-white font-display leading-[1.18] sm:leading-[1.12]">
              Precision Technical Manpower Infrastructure for Global Industry.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed px-2 sm:px-0">
              Govt. of India MEA-Approved executive search & technical workforce mobilization connecting premier Indian engineering talent with industry leaders in South Korea, Middle East, India, and 6 continents.
            </p>

            {/* Action Buttons with Official Brand Royal Blue */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none mx-auto">
              <button
                onClick={onOpenEmployerModal}
                className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-1.5 font-display"
              >
                <span>Request Technical Workforce</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenApplyModal}
                className="px-6 py-3.5 rounded-full bg-[#f0e9dc] hover:bg-[#e8decb] dark:bg-zinc-900/90 dark:hover:bg-zinc-800 text-stone-800 dark:text-zinc-200 font-mono text-xs sm:text-sm border border-[#decfa8]/60 dark:border-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>SUBMIT_CV</span>
                <FileText className="w-3.5 h-3.5 text-[#0E75C6]" />
              </button>

              <button
                onClick={() => navigate('credential')}
                className="px-3 sm:px-4 py-2 sm:py-3.5 text-xs font-mono text-stone-600 dark:text-zinc-400 hover:text-[#0E75C6] dark:hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-[#0E75C6] dark:text-[#3894DB]" />
                <span>[ 30+ LICENCES ]</span>
              </button>
            </div>
          </div>

          {/* INTERACTIVE LIVE PRACTICE CONSOLE */}
          <div className="mt-10 sm:mt-14 max-w-5xl mx-auto">
            <div className="bento-card p-1 rounded-2xl">
              
              {/* Console Header Tabs with Brand Colors */}
              <div className="flex items-center justify-between p-2.5 sm:p-3 border-b border-[#e7e0d3] dark:border-white/[0.08] bg-[#f7f2ea] dark:bg-zinc-950/80 rounded-t-xl overflow-x-auto no-scrollbar gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <button
                    onClick={() => setActiveConsoleTab('korea')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all whitespace-nowrap ${
                      activeConsoleTab === 'korea' 
                        ? 'bg-[#0E75C6] text-white font-bold shadow-md shadow-blue-500/20' 
                        : 'text-stone-600 dark:text-zinc-400 hover:text-[#0E75C6] hover:bg-[#eae1d0] dark:hover:bg-zinc-900'
                    }`}
                  >
                    SOUTH_KOREA
                  </button>
                  <button
                    onClick={() => setActiveConsoleTab('gcc')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all whitespace-nowrap ${
                      activeConsoleTab === 'gcc' 
                        ? 'bg-[#E91B27] text-white font-bold shadow-md shadow-red-500/20' 
                        : 'text-stone-600 dark:text-zinc-400 hover:text-[#E91B27] hover:bg-[#eae1d0] dark:hover:bg-zinc-900'
                    }`}
                  >
                    GCC_EPC
                  </button>
                  <button
                    onClick={() => setActiveConsoleTab('domestic')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all whitespace-nowrap ${
                      activeConsoleTab === 'domestic' 
                        ? 'bg-[#0E75C6] text-white font-bold shadow-md shadow-blue-500/20' 
                        : 'text-stone-600 dark:text-zinc-400 hover:text-[#0E75C6] hover:bg-[#eae1d0] dark:hover:bg-zinc-900'
                    }`}
                  >
                    INDIA_SEARCH
                  </button>
                  <button
                    onClick={() => setActiveConsoleTab('trade_ai')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all whitespace-nowrap ${
                      activeConsoleTab === 'trade_ai' 
                        ? 'bg-amber-600 text-white font-bold shadow-md' 
                        : 'text-stone-600 dark:text-zinc-400 hover:text-amber-600 hover:bg-[#eae1d0] dark:hover:bg-zinc-900'
                    }`}
                  >
                    TRADE_AI
                  </button>
                </div>

                <span className="font-mono text-[9px] sm:text-[10px] text-stone-500 uppercase tracking-widest hidden md:inline shrink-0">
                  <span className="text-[#E91B27]">●</span> ACTIVE PIPELINE
                </span>
              </div>

              {/* Console Body */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeConsoleTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center bg-white dark:bg-transparent rounded-b-xl"
                >
                  <div className="md:col-span-7 space-y-3 sm:space-y-4 text-left">
                    <span className={`mono-tag ${activeData.brandClass} border-current/30`}>
                      {activeData.tag}
                    </span>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-stone-950 dark:text-white font-display">
                      {activeData.title}
                    </h3>

                    <div className="space-y-1.5 sm:space-y-2 text-xs text-stone-600 dark:text-zinc-300 font-mono">
                      <div><strong className="text-stone-400 dark:text-zinc-500">OPERATIONAL_ZONES:</strong> {activeData.location}</div>
                      <div><strong className="text-stone-400 dark:text-zinc-500">CLIENT_NETWORK:</strong> <span className="text-stone-800 dark:text-zinc-200">{activeData.partners}</span></div>
                      <div><strong className="text-stone-400 dark:text-zinc-500">PROVEN_VOLUME:</strong> <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">{activeData.metrics}</span></div>
                    </div>

                    <div className="pt-1 sm:pt-2">
                      <span className="text-[10px] sm:text-[11px] font-mono text-stone-500 uppercase tracking-widest block mb-2 font-semibold">
                        SPECIALIZED TECHNICAL CADRES:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeData.disciplines.map((d, i) => (
                          <span key={i} className="px-2 sm:px-2.5 py-1 rounded-md bg-[#f4efe6] dark:bg-zinc-900 border border-[#e2d8c7] dark:border-white/[0.08] text-[11px] sm:text-xs text-stone-700 dark:text-zinc-300 font-mono">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-[#e7e0d3] dark:border-white/10 bg-[#f4efe6] dark:bg-zinc-950 relative group shadow-sm aspect-video sm:aspect-auto sm:h-48 md:h-56">
                      <img 
                        src={activeData.image} 
                        alt={activeData.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3 sm:p-4">
                        <span className="font-mono text-[11px] sm:text-xs text-white font-medium flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FDD504] shrink-0" />
                          Verified Mobilization Track
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>
      </section>

      {/* STATS BENTO ROW */}
      <section className="py-8 sm:py-12 border-b border-[#e7e0d3] dark:border-white/[0.08] bg-[#f4efe6] dark:bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {KEY_STATS.map((stat, idx) => (
              <div key={idx} className="bento-card p-4 sm:p-6 space-y-1">
                <span className="font-mono text-[9px] sm:text-[10px] text-stone-500 uppercase tracking-widest block font-semibold">
                  STAT_METRIC // 0{idx + 1}
                </span>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0E75C6] dark:text-[#3894DB] font-display">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-stone-700 dark:text-zinc-300 font-mono mt-1">
                  {stat.label}
                </div>
                <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5 leading-snug">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LOGO MARQUEE */}
      <ClientMarquee />

      {/* 4-PILLAR BENTO GRID WITH ANB BRAND PALETTE */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              ARCHITECTURE // CORE CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight">
              End-to-End Workforce Infrastructure
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-stone-600 dark:text-zinc-400 leading-relaxed">
              Four specialized divisions executing cross-border recruitment, executive search, trade facilitation, and applied industrial AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6">
            
            {/* Bento Card 1: Overseas Mobilization (ANB Royal Blue #0E75C6) */}
            <div 
              onClick={() => navigate('overseas')}
              className="lg:col-span-7 bento-card p-5 sm:p-8 cursor-pointer flex flex-col justify-between group border-l-4 border-l-[#0E75C6]"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
                    [01 // MEA_RC_B2204]
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-[#0E75C6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-950 dark:text-white font-display group-hover:text-[#0E75C6] transition-colors">
                  Overseas Technical Mobilization
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                  Authorized recruitment agent under Ministry of External Affairs, Govt. of India. Direct sourcing and mobilization of shipyard fabricators, GIS electrical engineers, and heavy EPC specialists to South Korea, Saudi Arabia, UAE, and Qatar.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-2 font-mono text-xs text-stone-700 dark:text-zinc-300">
                  <div className="p-3 rounded-lg bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06]">
                    <span className="text-[#0E75C6] dark:text-[#3894DB] block text-[10px] font-bold">KOREA SHIPYARDS</span>
                    Samsung Heavy • Hanwha • Daewoo
                  </div>
                  <div className="p-3 rounded-lg bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06]">
                    <span className="text-[#E91B27] dark:text-[#F04C56] block text-[10px] font-bold">GCC POWER GRIDS</span>
                    Al Babtain • 380kV GIS Substations
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs text-stone-500 dark:text-zinc-400">
                <span>100% e-Migrate Cleared</span>
                <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold group-hover:underline">EXPLORE OVERSEAS →</span>
              </div>
            </div>

            {/* Bento Card 2: Domestic Search (ANB Crimson Red #E91B27) */}
            <div 
              onClick={() => navigate('domestic')}
              className="lg:col-span-5 bento-card p-5 sm:p-8 cursor-pointer flex flex-col justify-between group border-l-4 border-l-[#E91B27]"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-[#E91B27] dark:text-[#F04C56] border-[#E91B27]/30 bg-red-50 dark:bg-red-500/5">
                    [02 // DOMESTIC_SEARCH]
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-[#E91B27] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display group-hover:text-[#E91B27] transition-colors">
                  PAN-India Executive Search
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                  Headhunting proven managerial and C-Suite leadership for Indian business houses and multinational subsidiaries across 16+ industry verticals.
                </p>

                <div className="p-3 rounded-lg bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] font-mono text-xs text-stone-700 dark:text-zinc-300 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">SLA:</span>
                    <span className="font-bold text-[#E91B27]">48-Hour Shortlist</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400 dark:text-zinc-500">GUARANTEE:</span>
                    <span>Full Replacement Assurance</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs text-stone-500 dark:text-zinc-400">
                <span>16+ Industry Practices</span>
                <span className="text-[#E91B27] dark:text-[#F04C56] font-bold group-hover:underline">VIEW SECTORS →</span>
              </div>
            </div>

            {/* Bento Card 3: Import-Export (ANB Royal Blue #0E75C6) */}
            <div 
              onClick={() => navigate('trade-ai')}
              className="lg:col-span-5 bento-card p-5 sm:p-8 cursor-pointer flex flex-col justify-between group border-l-4 border-l-[#0E75C6]"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
                    [03 // GLOBAL_TRADE]
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-[#0E75C6] transition-all" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display group-hover:text-[#0E75C6] transition-colors">
                  Import-Export Facilitation
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                  Ministry of Commerce & Industry registered (IEC 0416928561) global trade consulting, multi-modal freight logistics, and customs documentation across 6 continents.
                </p>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs text-stone-500 dark:text-zinc-400">
                <span>IEC: 0416928561</span>
                <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold group-hover:underline">TRADE DESK →</span>
              </div>
            </div>

            {/* Bento Card 4: Industrial AI (ANB Golden Yellow #FDD504 accent) */}
            <div 
              onClick={() => navigate('trade-ai')}
              className="lg:col-span-7 bento-card p-5 sm:p-8 cursor-pointer flex flex-col justify-between group border-l-4 border-l-[#FDD504]"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-amber-700 dark:text-[#FDD504] border-[#FDD504]/50 bg-amber-50 dark:bg-amber-500/5">
                    [04 // APPLIED_AI]
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-amber-600 transition-all" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display group-hover:text-amber-700 dark:group-hover:text-[#FDD504] transition-colors">
                  Applied Industrial Artificial Intelligence
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                  Strategic machine learning models deployed for heavy manufacturing: predictive maintenance for turbine and CNC downtime reduction, automated optical quality inspection, and defense electronics supply advisory.
                </p>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] text-stone-700 dark:text-zinc-300 text-[11px] sm:text-xs">
                    ● Predictive Maintenance (-35% Downtime)
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] text-stone-700 dark:text-zinc-300 text-[11px] sm:text-xs">
                    ● Automated Optical Quality (99.8% Precision)
                  </span>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center justify-between font-mono text-xs text-stone-500 dark:text-zinc-400">
                <span>Manufacturing & Defense</span>
                <span className="text-amber-700 dark:text-[#FDD504] font-bold group-hover:underline">AI ADVISORY →</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEADERSHIP STATEMENT */}
      <section className="py-14 sm:py-20 bg-[#f4efe6] dark:bg-[#08080a] border-y border-[#e7e0d3] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 sm:w-64 md:w-72 rounded-2xl overflow-hidden border-2 border-[#0E75C6]/30 bg-white dark:bg-zinc-950 p-2 shadow-md dark:shadow-2xl">
                <img 
                  src="/images/md.jpg" 
                  alt="D. Ashok Kumar - MD & CEO"
                  className="w-full h-auto object-cover rounded-xl"
                />
                <div className="p-3 text-center">
                  <div className="font-bold text-stone-950 dark:text-white text-sm sm:text-base font-display">D. Ashok Kumar</div>
                  <div className="font-mono text-[10px] text-[#0E75C6] dark:text-[#3894DB] font-bold">M.A., M.B.A., A.I., D.C.P.</div>
                  <div className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">Managing Director & CEO</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3 sm:space-y-4 text-left">
              <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
                EXECUTIVE // KEYNOTE
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display leading-tight">
                "Connecting Exceptional Indian Engineering Talent to the World's Most Demanding Mega-Projects."
              </h2>
              <p className="text-stone-600 dark:text-zinc-300 text-xs sm:text-sm md:text-base leading-relaxed">
                "At Anew Beginning HR Private Limited ( a n b ), our mission is to deliver an <em>Ultimate Staffing Experience</em> grounded in absolute ethical compliance, rigorous technical trade testing, and cross-border agility. We prepare Indian professionals to excel in global industrial boardrooms and complex overseas shipyard environments."
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  onClick={() => navigate('ceo')}
                  className="px-5 py-2.5 sm:py-3 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display text-center shadow-md shadow-blue-500/20"
                >
                  Read CEO Message
                </button>
                <button
                  onClick={() => navigate('appreciation')}
                  className="px-5 py-2.5 sm:py-3 rounded-full bg-white dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 border border-[#ded3c1] dark:border-white/10 font-mono text-xs uppercase tracking-wider transition-all text-center hover:text-[#0E75C6]"
                >
                  Inspect Client Letters
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VERIFIED CLIENT TESTIMONIAL TERMINAL */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              VERIFIED // COMMENDATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              Client Endorsements from South Korea & GCC
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400">
              Authentic feedback letters from Global HR Directors and Vice Presidents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {TESTIMONIALS.slice(0, 6).map((t) => (
              <div key={t.id} className="bento-card p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <p className="text-xs sm:text-sm text-stone-700 dark:text-zinc-300 leading-relaxed italic">
                  "{t.quote}"
                </p>

                <div className="pt-4 border-t border-[#e7e0d3] dark:border-white/[0.08] flex items-center gap-3">
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg overflow-hidden bg-[#f4efe6] dark:bg-zinc-900 p-0.5 shrink-0 border border-[#e0d6c5] dark:border-white/10">
                    <img src={t.avatar} alt={t.company} className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-stone-950 dark:text-white font-display truncate">
                      {t.author}
                    </div>
                    <div className="text-[11px] text-[#0E75C6] dark:text-[#3894DB] font-mono font-medium truncate">
                      {t.designation}
                    </div>
                    <div className="text-[10px] text-stone-500 truncate">
                      {t.company} • {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <button
              onClick={() => navigate('appreciation')}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#f4efe6] dark:bg-zinc-900 hover:bg-[#ede4d4] dark:hover:bg-zinc-800 border border-[#0E75C6]/30 text-[#0E75C6] dark:text-[#3894DB] text-xs font-mono uppercase tracking-wider transition-all"
            >
              <span>INSPECT_ALL_PARTNER_COMMENDATIONS</span>
              <ArrowRight className="w-4 h-4 text-[#0E75C6]" />
            </button>
          </div>

        </div>
      </section>

      {/* STATUTORY FAQ ACCORDION */}
      <section className="py-14 sm:py-20 bg-[#f4efe6] dark:bg-[#060608] border-t border-[#e7e0d3] dark:border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-8 sm:mb-12 space-y-2">
            <span className="mono-tag text-stone-600 dark:text-zinc-400">
              KNOWLEDGE // STATUTORY COMPLIANCE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 dark:text-white font-display">
              Frequently Answered Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_LIST.map((faq, i) => (
              <div key={i} className="p-4 sm:p-5 rounded-xl bento-card space-y-2">
                <div className="flex items-start gap-2.5">
                  <Terminal className="w-4 h-4 text-[#0E75C6] dark:text-[#3894DB] shrink-0 mt-0.5" />
                  <h4 className="text-xs sm:text-sm font-bold text-stone-950 dark:text-white font-display">
                    {faq.q}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed pl-6.5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black border-t border-[#e7e0d3] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bento-card p-6 sm:p-10 md:p-14 text-center max-w-4xl mx-auto space-y-4 sm:space-y-6 border-t-4 border-t-[#0E75C6]">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              DISPATCH // RECRUITMENT DESK
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-stone-950 dark:text-white font-display">
              Ready to Mobilize High-Caliber Technical Talent?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-stone-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Connect directly with our Managing Director & practice heads across our Chennai Corporate HQ and South Korea liaison desk.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 pt-2">
              <button
                onClick={onOpenEmployerModal}
                className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display shadow-lg shadow-blue-500/25 text-center"
              >
                Hire Corporate Talent
              </button>
              <button
                onClick={onOpenApplyModal}
                className="px-6 py-3.5 rounded-full bg-[#f0e9dc] hover:bg-[#e8decb] dark:bg-zinc-900 dark:hover:bg-zinc-800 text-stone-800 dark:text-white font-mono text-xs uppercase tracking-wider border border-[#decfa8]/70 dark:border-white/10 transition-all text-center"
              >
                SUBMIT_CANDIDATE_CV
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
