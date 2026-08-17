import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, ShieldCheck, CheckCircle2, ArrowRight, ArrowUpRight, Plane, 
  Award, FileText, Building2, Anchor, Cpu, Zap, Flame, Terminal, Clock 
} from 'lucide-react';
import { COMPANY_INFO, CURRENT_JOB_VACANCIES } from '../data/companyData';

export const OverseasPage = ({ setActivePage, onOpenApplyModal, onOpenEmployerModal }) => {
  const overseasJobs = CURRENT_JOB_VACANCIES.filter(j => j.type.includes('Overseas'));

  const deploymentSteps = [
    {
      code: "STAGE_01",
      title: "Demand Verification & Job Order Clearance",
      desc: "Authentication of Job Order, Demand Letter, and Power of Attorney via MEA e-Migrate portal with attested salary structures."
    },
    {
      code: "STAGE_02",
      title: "Precision Sourcing & Technical Trade Testing",
      desc: "Screening from our 200,000+ verified engineering repository with practical trade workshops in certified evaluation centers."
    },
    {
      code: "STAGE_03",
      title: "Client Technical Interview Delegations",
      desc: "Coordination of in-person client assessment drives across Chennai, Mumbai, Delhi, Baroda, or live interactive technical panels."
    },
    {
      code: "STAGE_04",
      title: "Medical & Background Verification",
      desc: "Authorized medical tests at accredited GAMCA, Wadiah, or South Korea-approved centers with Police Clearance Certificates (PCC)."
    },
    {
      code: "STAGE_05",
      title: "MEA e-Migrate Clearance & Visa Stamping",
      desc: "Processing of Emigration Clearance (ECR/ECNR), Embassy document attestations, and rapid overseas work visa stamping."
    },
    {
      code: "STAGE_06",
      title: "Pre-Departure Briefing & Mobilization",
      desc: "Cross-cultural readiness training, contractual signing, flight ticket issuance, and on-ground airport arrival liaison."
    }
  ];

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              MEA_GOVT_APPROVED // RC NO: {COMPANY_INFO.meaRcNo}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
                Overseas Technical Workforce & Global Mobilization Infrastructure.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed">
                Officially accredited Recruiting Agent under Ministry of External Affairs, Govt. of India (Valid to 2029). Sourcing, testing, and deploying specialized engineers and technicians to heavy industrial projects in South Korea, Saudi Arabia, UAE, Qatar, and Europe.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2 max-w-md sm:max-w-none">
                <button
                  onClick={onOpenEmployerModal}
                  className="px-6 py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/25"
                >
                  <span>Request Overseas Crew</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenApplyModal()}
                  className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#f0e9dc] hover:bg-[#e8decb] dark:bg-zinc-900 dark:hover:bg-zinc-800 text-stone-800 dark:text-zinc-200 font-mono text-xs uppercase tracking-wider border border-[#decfa8]/60 dark:border-white/10 transition-all text-center"
                >
                  SUBMIT_OVERSEAS_CV
                </button>
              </div>
            </div>

            {/* Quick Hubs Bento Card */}
            <div className="lg:col-span-4">
              <div className="bento-card p-4 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#0E75C6]">
                <span className="text-stone-400 dark:text-zinc-500 block text-[10px] uppercase tracking-widest font-bold border-b border-[#e7e0d3] dark:border-white/[0.08] pb-2">
                  // DEPLOYMENT HUBS
                </span>

                <div className="p-3 rounded-lg bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] space-y-1">
                  <div className="text-[#0E75C6] dark:text-[#3894DB] font-bold flex items-center gap-2">
                    <Anchor className="w-3.5 h-3.5 text-[#0E75C6]" />
                    SOUTH KOREA SHIPYARDS
                  </div>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 font-sans">
                    Geoje, Ulsan, Busan • Sourcing for Samsung Heavy, Hanwha Ocean, Hyundai Heavy.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#f7f2ea] dark:bg-zinc-950 border border-[#e7e0d3] dark:border-white/[0.06] space-y-1">
                  <div className="text-[#E91B27] dark:text-[#F04C56] font-bold flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-[#E91B27]" />
                    GCC POWER & SUBSTATIONS
                  </div>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 font-sans">
                    Saudi Arabia, UAE, Qatar • 380kV GIS testing & Transmission leads for Al Babtain.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6-STAGE MOBILIZATION ROADMAP */}
      <section className="py-14 sm:py-20 bg-[#f4efe6] dark:bg-[#050507] border-b border-[#e7e0d3] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              PIPELINE // MOBILIZATION LIFECYCLE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              6-Stage Rapid Overseas Deployment Workflow
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400">
              Executed with 100% MEA e-Migrate compliance under the Emigration Act 1983.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {deploymentSteps.map((step, idx) => (
              <div key={idx} className="bento-card p-5 sm:p-6 space-y-3 flex flex-col justify-between hover:border-l-4 hover:border-l-[#0E75C6]">
                <div>
                  <span className="font-mono text-xs font-bold text-[#0E75C6] dark:text-[#3894DB] block mb-1">
                    {step.code}
                  </span>
                  <h3 className="text-base font-bold text-stone-950 dark:text-white font-display mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#e7e0d3] dark:border-white/[0.06] font-mono text-[10px] text-stone-500 flex items-center justify-between">
                  <span>SOP_VERIFIED</span>
                  <span className="text-[#0E75C6] dark:text-[#3894DB] font-semibold">● ACTIVE</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* LIVE OVERSEAS REQUISITIONS */}
      <section className="py-14 sm:py-20 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 space-y-2">
            <span className="mono-tag text-[#E91B27] dark:text-[#F04C56] border-[#E91B27]/30 bg-red-50 dark:bg-red-500/5">
              REQUISITIONS // ACTIVE OVERSEAS DEMAND
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-950 dark:text-white font-display">
              Verified Overseas Vacancies
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-400">
              Direct MEA-cleared positions with verified salaries, expat perks, and visa sponsorships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {overseasJobs.map((job) => (
              <div key={job.id} className="bento-card p-5 sm:p-7 flex flex-col justify-between space-y-4 sm:space-y-5 border-l-4 border-l-[#0E75C6]">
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
                  <span className="text-stone-500 truncate mr-2">EMAIL: jobs@anbhr.com</span>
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
