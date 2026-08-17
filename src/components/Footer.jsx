import React from 'react';
import { 
  Building2, Globe, Sparkles, ShieldCheck, Award, Phone, Mail, 
  MapPin, Clock, ArrowUpRight, CheckCircle2, Heart 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Footer = ({ setActivePage, onOpenApplyModal, onOpenEmployerModal }) => {
  const navigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f4efe6] dark:bg-[#050507] border-t border-[#e7e0d3] dark:border-white/[0.08] text-stone-600 dark:text-zinc-400 font-sans transition-colors duration-200">
      
      {/* Top Statutory Certification Strip */}
      <div className="border-b border-[#e7e0d3] dark:border-white/[0.08] py-4 sm:py-6 bg-[#ede6d8] dark:bg-black/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 font-mono text-[10px] sm:text-xs">
            
            {/* MEA RC - ANB Royal Blue */}
            <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white dark:bg-zinc-950 border-l-4 border-l-[#0E75C6] shadow-sm">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-lg bg-[#0E75C6]/10 flex items-center justify-center text-[#0E75C6] shrink-0">
                <ShieldCheck className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-stone-400 dark:text-zinc-500 block text-[9px] truncate">MEA GOVT. RC</span>
                <strong className="text-[#0E75C6] dark:text-[#3894DB] truncate block font-bold">{COMPANY_INFO.meaRcNo}</strong>
              </div>
            </div>

            {/* MCA CIN - ANB Crimson Red */}
            <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white dark:bg-zinc-950 border-l-4 border-l-[#E91B27] shadow-sm">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-lg bg-[#E91B27]/10 flex items-center justify-center text-[#E91B27] shrink-0">
                <Building2 className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-stone-400 dark:text-zinc-500 block text-[9px] truncate">MCA CIN REG</span>
                <strong className="text-stone-900 dark:text-zinc-200 truncate block">{COMPANY_INFO.cin}</strong>
              </div>
            </div>

            {/* ISO 9001 - ANB Golden Yellow */}
            <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white dark:bg-zinc-950 border-l-4 border-l-[#FDD504] shadow-sm">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-lg bg-[#FDD504]/20 flex items-center justify-center text-amber-700 dark:text-[#FDD504] shrink-0">
                <Award className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-stone-400 dark:text-zinc-500 block text-[9px] truncate">ISO 9001:2015</span>
                <strong className="text-stone-900 dark:text-zinc-200 truncate block">IAF Accredited QMS</strong>
              </div>
            </div>

            {/* DGFT IEC - ANB Royal Blue */}
            <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white dark:bg-zinc-950 border-l-4 border-l-[#0E75C6] shadow-sm">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-lg bg-[#0E75C6]/10 flex items-center justify-center text-[#0E75C6] shrink-0">
                <Globe className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-stone-400 dark:text-zinc-500 block text-[9px] truncate">DGFT IEC CODE</span>
                <strong className="text-stone-900 dark:text-zinc-200 truncate block">{COMPANY_INFO.iec}</strong>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Navigation Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          
          {/* Brand & Corporate Overview (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="ANB HR Logo" className="h-10 w-auto object-contain" />
              <div>
                <span className="font-display font-extrabold text-lg text-stone-950 dark:text-white flex items-center gap-1">
                  <span className="text-[#0E75C6]">anb</span>
                  <span className="text-[#E91B27]">/</span>
                  <span>Anew Beginning</span>
                </span>
                <span className="font-mono text-[9px] block text-[#0E75C6] dark:text-[#3894DB] uppercase font-bold">
                  HR Private Limited
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed font-sans">
              Govt. of India MEA-Approved Recruiting Agent (RC No. B-2204) and global manpower advisory deploying skilled Indian technical talent across South Korea shipyards, Middle East EPC grids, and PAN-India corporate enterprises.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <img src="/images/iso-logo.jpg" alt="ISO" className="h-7 w-auto object-contain rounded bg-white p-0.5 border border-[#e0d6c5]" />
              <img src="/images/iaf-logo.png" alt="IAF" className="h-7 w-auto object-contain rounded bg-white p-0.5 border border-[#e0d6c5]" />
              <img src="/images/external-affairs.png" alt="MEA" className="h-7 w-auto object-contain rounded bg-white p-0.5 border border-[#e0d6c5]" />
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-mono text-xs">
            <span className="text-[#0E75C6] dark:text-[#3894DB] uppercase tracking-widest block font-bold text-[10px]">
              // CORE_PRACTICES
            </span>
            <ul className="space-y-2 text-stone-700 dark:text-zinc-300">
              <li><button onClick={() => navigate('overseas')} className="hover:text-[#0E75C6] transition-colors">Overseas Mobilization</button></li>
              <li><button onClick={() => navigate('domestic')} className="hover:text-[#E91B27] transition-colors">PAN-India Search</button></li>
              <li><button onClick={() => navigate('trade-ai')} className="hover:text-amber-600 transition-colors">Global Trade & AI</button></li>
              <li><button onClick={() => navigate('ceo')} className="hover:text-[#0E75C6] transition-colors">Leadership Address</button></li>
              <li><button onClick={() => navigate('credential')} className="hover:text-[#0E75C6] transition-colors">Statutory Licences</button></li>
              <li><button onClick={() => navigate('appreciation')} className="hover:text-[#0E75C6] transition-colors">Client Letters</button></li>
            </ul>
          </div>

          {/* Quick Links 2 (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-mono text-xs">
            <span className="text-[#E91B27] dark:text-[#F04C56] uppercase tracking-widest block font-bold text-[10px]">
              // ENGAGEMENT
            </span>
            <ul className="space-y-2 text-stone-700 dark:text-zinc-300">
              <li><button onClick={onOpenEmployerModal} className="hover:text-[#0E75C6] font-bold text-[#0E75C6] transition-colors">Hire Technical Talent →</button></li>
              <li><button onClick={onOpenApplyModal} className="hover:text-[#E91B27] font-bold text-[#E91B27] transition-colors">Submit Candidate CV →</button></li>
              <li><button onClick={() => navigate('contact')} className="hover:text-[#0E75C6] transition-colors">Global Desks</button></li>
              <li><a href={`tel:${COMPANY_INFO.phonePrimary}`} className="hover:text-[#0E75C6] transition-colors">Direct Recruiter Line</a></li>
              <li><a href={`mailto:${COMPANY_INFO.emailJobs}`} className="hover:text-[#0E75C6] transition-colors">Job Application Desk</a></li>
            </ul>
          </div>

          {/* Dual Headquarters (4 cols) */}
          <div className="lg:col-span-4 space-y-3 font-mono text-xs text-left">
            <span className="text-stone-400 dark:text-zinc-500 uppercase tracking-widest block font-bold text-[10px]">
              // OPERATIONAL_LOCATIONS
            </span>

            <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border-l-4 border-l-[#0E75C6] shadow-sm space-y-1">
              <strong className="text-stone-950 dark:text-white block font-sans">Corporate Registered HQ (India)</strong>
              <p className="text-[11px] text-stone-600 dark:text-zinc-400 font-sans leading-relaxed">
                Flat T1, 3rd Floor, Srinikathan Nivas, Kamarajar High Road, New Perungalathur, Chennai - 600063, Tamil Nadu, India.
              </p>
              <div className="text-[11px] text-stone-500 pt-1">
                TEL: <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-[#0E75C6] dark:text-[#3894DB] font-bold hover:underline">{COMPANY_INFO.phonePrimary}</a>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border-l-4 border-l-[#E91B27] shadow-sm space-y-1">
              <strong className="text-stone-950 dark:text-white block font-sans">South Korea Liaison Office</strong>
              <p className="text-[11px] text-stone-600 dark:text-zinc-400 font-sans leading-relaxed">
                ANB Korea, 22, Anjeong-ro 29beon-gil, Paengseong-eup, Pyeongtaek-si, Gyeonggi-do, Republic of Korea.
              </p>
              <div className="text-[11px] text-stone-500 pt-1">
                REG NO: <span className="text-[#E91B27] font-bold">857-30-01945</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Statutory Copyright */}
        <div className="mt-12 pt-6 border-t border-[#e7e0d3] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-stone-500">
          <div>
            © {new Date().getFullYear()} Anew Beginning HR Private Limited (<span className="text-[#0E75C6] font-bold">a</span> <span className="text-[#E91B27] font-bold">n</span> <span className="text-[#FDD504] font-bold">b</span>). All Rights Reserved.
          </div>
          <div className="text-[11px] text-stone-400 dark:text-zinc-600">
            CIN: U74999TN2016PTC112610 • MEA RC B-2204/TN/COM/100/5/10559/2024
          </div>
        </div>

      </div>

    </footer>
  );
};
