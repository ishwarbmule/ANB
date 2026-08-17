import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, Send, ShieldCheck, 
  ExternalLink, Building2, Globe2, QrCode, CheckCircle2, Terminal 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import confetti from 'canvas-confetti';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Corporate Manpower Requisition',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          
          <div className="flex justify-center mb-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              DISPATCH // GLOBAL HEADQUARTERS & OVERSEAS DESK
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
            Connect with Our Executive Recruitment Command.
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-stone-600 dark:text-zinc-400 leading-relaxed font-normal">
            Direct communication channels for corporate manpower requisitions, overseas project mobilization consultations, and candidate recruitment inquiries across India and South Korea.
          </p>
        </div>
      </section>

      {/* DUAL OFFICE CARDS & INQUIRY FORM */}
      <section className="py-12 sm:py-16 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            
            {/* Left: Dual Office Information (5 cols) */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              
              {/* Corporate Reg HQ (India) */}
              <div className="bento-card p-5 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#0E75C6]">
                <div className="flex items-center justify-between border-b border-[#e7e0d3] dark:border-white/[0.08] pb-3">
                  <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/20 bg-blue-50 dark:bg-blue-500/5">
                    [01 // INDIA_HQ]
                  </span>
                  <span className="text-stone-500 text-[10px]">CIN: {COMPANY_INFO.cin}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white font-display">
                  Corporate Registered Headquarters
                </h3>

                <p className="text-xs text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                  <strong>Anew Beginning HR Private Limited</strong><br />
                  {COMPANY_INFO.headquarters.building}, {COMPANY_INFO.headquarters.street},<br />
                  {COMPANY_INFO.headquarters.landmark}, {COMPANY_INFO.headquarters.area},<br />
                  {COMPANY_INFO.headquarters.city} - 600063, {COMPANY_INFO.headquarters.country}.
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[#e7e0d3] dark:border-white/[0.06] text-stone-600 dark:text-zinc-400">
                  <div className="flex items-center justify-between">
                    <span>PHONE:</span>
                    <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-[#0E75C6] dark:text-[#3894DB] font-semibold hover:underline">{COMPANY_INFO.phonePrimary}</a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>EMAIL:</span>
                    <a href={`mailto:${COMPANY_INFO.emailPrimary}`} className="text-[#0E75C6] dark:text-[#3894DB] hover:underline">{COMPANY_INFO.emailPrimary}</a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>HOURS:</span>
                    <span className="text-stone-800 dark:text-zinc-300">{COMPANY_INFO.businessHours}</span>
                  </div>
                </div>
              </div>

              {/* Overseas Office (South Korea) */}
              <div className="bento-card p-5 sm:p-6 space-y-3 font-mono text-xs border-l-4 border-l-[#E91B27]">
                <div className="flex items-center justify-between border-b border-[#e7e0d3] dark:border-white/[0.08] pb-3">
                  <span className="mono-tag text-[#E91B27] dark:text-[#F04C56] border-[#E91B27]/20 bg-red-50 dark:bg-red-500/5">
                    [02 // KOREA_DESK]
                  </span>
                  <span className="text-stone-500 text-[10px]">REG: {COMPANY_INFO.overseasOffice.regNo}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white font-display">
                  South Korea Liaison Office
                </h3>

                <p className="text-xs text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
                  <strong>ANB Korea</strong><br />
                  {COMPANY_INFO.overseasOffice.address},<br />
                  {COMPANY_INFO.overseasOffice.city}, {COMPANY_INFO.overseasOffice.country}.
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[#e7e0d3] dark:border-white/[0.06] text-stone-600 dark:text-zinc-400">
                  <div className="flex items-center justify-between">
                    <span>FOCUS:</span>
                    <span className="text-stone-800 dark:text-zinc-300">{COMPANY_INFO.overseasOffice.focus}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>DIRECT:</span>
                    <a href={`mailto:${COMPANY_INFO.emailOverseas}`} className="text-[#E91B27] dark:text-[#F04C56] hover:underline font-semibold">{COMPANY_INFO.emailOverseas}</a>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Message Dispatcher Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bento-card p-6 sm:p-8 md:p-10 space-y-5 sm:space-y-6">
                
                <div className="border-b border-[#e7e0d3] dark:border-white/[0.08] pb-4">
                  <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">TRANSMISSION</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white font-display mt-2">
                    Executive Inquiry Dispatcher
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 mt-1 font-sans">
                    Inquiries are routed directly to Managing Director D. Ashok Kumar and practice heads.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-zinc-950 border border-emerald-500/30 text-center space-y-3 font-mono">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                    <h4 className="text-lg font-bold text-stone-950 dark:text-white font-display">
                      TRANSMISSION_DELIVERED
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-zinc-400 font-sans max-w-md mx-auto leading-relaxed">
                      Thank you for contacting ANB Global. Our executive practice lead will review your specifications and get in touch within 12 business hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 px-5 py-2 rounded-full bg-[#f4efe6] dark:bg-zinc-900 text-stone-800 dark:text-zinc-300 text-xs border border-[#e0d6c5] dark:border-white/10 hover:text-[#0E75C6]"
                    >
                      SEND_ANOTHER_MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5">
                        <label className="text-stone-600 dark:text-zinc-400 block uppercase">FULL_NAME *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-stone-600 dark:text-zinc-400 block uppercase">WORK_EMAIL *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="e.g. r.sharma@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5">
                        <label className="text-stone-600 dark:text-zinc-400 block uppercase">PHONE_NUMBER *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-stone-600 dark:text-zinc-400 block uppercase">INQUIRY_TYPE</label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({...formData, inquiryType: e.target.value})}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-[#0E75C6]"
                        >
                          <option value="Corporate Manpower Requisition">Corporate Manpower Requisition</option>
                          <option value="Overseas Technical Recruitment (MEA)">Overseas Technical Recruitment (MEA)</option>
                          <option value="Domestic Executive Search">Domestic Executive Search</option>
                          <option value="Import-Export & AI Advisory">Import-Export & AI Advisory</option>
                          <option value="Candidate Resume Submission">Candidate Resume Submission</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-stone-600 dark:text-zinc-400 block uppercase">MESSAGE_OR_REQUIREMENTS *</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Please specify your technical discipline, mobilization timeline, or career background..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6] font-sans text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Dispatch Inquiry to Executive Directorate</span>
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SOCIAL QR CARDS */}
      <section className="py-12 sm:py-16 bg-[#f4efe6] dark:bg-[#050507] border-t border-[#e7e0d3] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30">
              CHANNELS // INSTANT CONNECT QR DESKS
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-stone-950 dark:text-white font-display">
              Scan to Connect via Official Channels
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
            <div className="bento-card p-3 sm:p-4 text-center space-y-2 hover:border-[#0E75C6]">
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-white p-2 flex items-center justify-center border border-[#e0d6c5] dark:border-transparent">
                <img src="/images/google-scan.jpg" alt="Google QR" className="max-h-full max-w-full object-contain" />
              </div>
              <span className="font-mono text-[11px] sm:text-xs text-stone-800 dark:text-zinc-300 font-bold block truncate">GOOGLE_REVIEWS</span>
            </div>

            <div className="bento-card p-3 sm:p-4 text-center space-y-2 hover:border-[#0E75C6]">
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-white p-2 flex items-center justify-center border border-[#e0d6c5] dark:border-transparent">
                <img src="/images/linkedin-scan.jpg" alt="LinkedIn QR" className="max-h-full max-w-full object-contain" />
              </div>
              <span className="font-mono text-[11px] sm:text-xs text-stone-800 dark:text-zinc-300 font-bold block truncate">LINKEDIN_PAGE</span>
            </div>

            <div className="bento-card p-3 sm:p-4 text-center space-y-2 hover:border-[#E91B27]">
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-white p-2 flex items-center justify-center border border-[#e0d6c5] dark:border-transparent">
                <img src="/images/fb-scan.jpg" alt="Facebook QR" className="max-h-full max-w-full object-contain" />
              </div>
              <span className="font-mono text-[11px] sm:text-xs text-stone-800 dark:text-zinc-300 font-bold block truncate">FACEBOOK_OFFICIAL</span>
            </div>

            <div className="bento-card p-3 sm:p-4 text-center space-y-2 hover:border-[#FDD504]">
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-white p-2 flex items-center justify-center border border-[#e0d6c5] dark:border-transparent">
                <img src="/images/insta-scan.jpg" alt="Instagram QR" className="max-h-full max-w-full object-contain" />
              </div>
              <span className="font-mono text-[11px] sm:text-xs text-stone-800 dark:text-zinc-300 font-bold block truncate">INSTAGRAM_FEED</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
