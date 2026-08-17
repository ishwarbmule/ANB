import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, CheckCircle2, ShieldCheck, Building2, Send, 
  Sparkles, ArrowRight, Terminal 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const EmployerInquiryModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    sector: 'Shipbuilding & Marine Engineering',
    headcount: '10-25 Engineers',
    deploymentLocation: 'South Korea (Geoje/Ulsan)',
    timeline: 'Immediate (within 30 days)',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 800);
  };

  const resetForm = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bento-card max-w-xl w-full p-6 sm:p-8 relative bg-[#faf7f2] dark:bg-[#0a0a0c] border-2 border-[#0E75C6]/40 shadow-2xl text-stone-900 dark:text-zinc-100 font-mono text-xs max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-4 right-4 p-2 text-stone-500 dark:text-zinc-400 hover:text-[#0E75C6] rounded-lg hover:bg-[#f0e9dc] dark:hover:bg-zinc-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center space-y-4 font-mono">
            <CheckCircle2 className="w-12 h-12 text-[#0E75C6] dark:text-[#3894DB] mx-auto" />
            <h3 className="text-2xl font-bold text-stone-950 dark:text-white font-display">
              RFP_REQUISITION_RECEIVED
            </h3>
            <p className="text-xs text-stone-600 dark:text-zinc-400 font-sans max-w-sm mx-auto leading-relaxed">
              Your talent requisition RFP has been delivered to Managing Director D. Ashok Kumar. Our senior practice lead will contact you within 12 business hours.
            </p>
            <div className="pt-4">
              <button
                onClick={resetForm}
                className="px-6 py-2.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase font-display shadow-md shadow-blue-500/20"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-b border-[#e7e0d3] dark:border-white/[0.08] pb-3">
              <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/20 bg-blue-50 dark:bg-blue-500/5">
                ENTERPRISE RFP // TALENT REQUISITION
              </span>
              <h2 className="text-xl font-bold text-stone-950 dark:text-white font-display mt-2">
                Request Technical Workforce Mandate
              </h2>
              <p className="text-[11px] text-stone-500 dark:text-zinc-400 font-sans">
                Direct engagement for domestic executive search or overseas MEA-approved deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">COMPANY_NAME *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Samsung Heavy Industries"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">AUTHORIZED_CONTACT *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Park Jin-Woo, HR Director"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">OFFICIAL_EMAIL *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. talent@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">PHONE_OR_WHATSAPP *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +82 10-1234-5678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">PROJECT_LOCATION</label>
                <select
                  value={formData.deploymentLocation}
                  onChange={(e) => setFormData({ ...formData, deploymentLocation: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-[#0E75C6]"
                >
                  <option value="South Korea (Geoje/Ulsan/Pyeongtaek)">South Korea (Geoje/Ulsan/Pyeongtaek)</option>
                  <option value="Saudi Arabia (Riyadh/Dammam)">Saudi Arabia (Riyadh/Dammam)</option>
                  <option value="United Arab Emirates (UAE)">United Arab Emirates (UAE)</option>
                  <option value="Qatar / Oman / Kuwait">Qatar / Oman / Kuwait</option>
                  <option value="India (Domestic Executive Search)">India (Domestic Executive Search)</option>
                  <option value="Europe / Worldwide">Europe / Worldwide</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">CREW_VOLUME</label>
                <select
                  value={formData.headcount}
                  onChange={(e) => setFormData({ ...formData, headcount: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-[#0E75C6]"
                >
                  <option value="1-5 Specialists / Leadership">1-5 Specialists / Leadership</option>
                  <option value="10-25 Engineers">10-25 Engineers</option>
                  <option value="25-50 Technical Crew">25-50 Technical Crew</option>
                  <option value="50-150 Turnkey Manpower">50-150 Turnkey Manpower</option>
                  <option value="150+ Mega Project Crew">150+ Mega Project Crew</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">TECHNICAL_SPECIFICATIONS</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Mention required engineering certifications (e.g. Hull QA/QC, 380kV GIS, AWS CWI, Cleanroom)..."
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6] font-sans text-xs"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-500/25"
              >
                {isSubmitting ? 'DISPATCHING_RFP...' : 'DISPATCH ENTERPRISE TALENT RFP'}
              </button>
            </div>

            <div className="text-[10px] text-stone-500 dark:text-zinc-500 text-center font-mono">
              DIRECT DESK: ceo@anbhr.com • MEA RC B-2204 (100+ Capacity)
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
