import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, UploadCloud, CheckCircle2, ShieldCheck, FileText, 
  Sparkles, AlertCircle, ArrowRight, Terminal 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const JobApplyModal = ({ isOpen, onClose, selectedJob }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '3-5 Years',
    currentLocation: '',
    passportStatus: 'Valid Passport (> 2 Years)',
    jobRole: selectedJob ? `${selectedJob.title} (${selectedJob.id})` : 'General Technical Application',
    resumeFile: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  if (!isOpen) return null;

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFormData({ ...formData, resumeFile: e.dataTransfer.files[0] });
    }
  };

  const handleFileChange = (e) => {
    if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
      setFormData({ ...formData, resumeFile: e.dataTransfer.files[0] });
    } else if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resumeFile: e.target.files[0] });
    }
  };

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
              APPLICATION_RECORDED
            </h3>
            <p className="text-xs text-stone-600 dark:text-zinc-400 font-sans max-w-sm mx-auto leading-relaxed">
              Your profile has been indexed in our recruitment database. Our recruitment consultant for <strong>{formData.jobRole}</strong> will review your credentials and contact you within 24 hours.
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
                CANDIDATE PORTAL // DIRECT DISPATCH
              </span>
              <h2 className="text-xl font-bold text-stone-950 dark:text-white font-display mt-2">
                Submit Candidate Resume
              </h2>
              <p className="text-[11px] text-stone-500 dark:text-zinc-400 font-sans">
                Position: <strong className="text-[#0E75C6] dark:text-[#3894DB]">{formData.jobRole}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">FULL_NAME *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Suresh Kumar"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">EMAIL_ADDRESS *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. suresh@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">PHONE / WHATSAPP *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98400 12345"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">EXPERIENCE</label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-[#0E75C6]"
                >
                  <option value="1-3 Years">1-3 Years</option>
                  <option value="3-5 Years">3-5 Years</option>
                  <option value="5-8 Years">5-8 Years</option>
                  <option value="8-12 Years">8-12 Years</option>
                  <option value="12+ Years (Senior Lead)">12+ Years (Senior Lead)</option>
                </select>
              </div>
            </div>

            {/* Resume Upload Box */}
            <div className="space-y-1">
              <label className="text-[10px] text-stone-600 dark:text-zinc-400 uppercase block">ATTACH_RESUME (PDF/DOCX) *</label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleFileDrop}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                  dragActive ? 'border-[#0E75C6] bg-blue-50/50 dark:bg-blue-500/10' : 'border-[#d8cebe] bg-white dark:border-white/15 dark:bg-zinc-950 hover:border-[#0E75C6]'
                }`}
                onClick={() => document.getElementById('resume-file-input').click()}
              >
                <input
                  type="file"
                  id="resume-file-input"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <UploadCloud className="w-6 h-6 text-[#0E75C6] dark:text-[#3894DB] mx-auto mb-1.5" />
                {formData.resumeFile ? (
                  <div className="text-xs text-[#0E75C6] dark:text-[#3894DB] font-bold">
                    ✓ {formData.resumeFile.name} (Ready to Dispatch)
                  </div>
                ) : (
                  <div className="text-stone-500 dark:text-zinc-400 text-[11px] font-sans">
                    <span className="text-[#0E75C6] dark:text-[#3894DB] font-semibold font-mono">CLICK TO BROWSE</span> or drag resume here (PDF, DOCX max 10MB)
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider transition-all font-display flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-500/25"
              >
                {isSubmitting ? 'DISPATCHING_APPLICATION...' : 'SUBMIT CANDIDATE APPLICATION'}
              </button>
            </div>

            <div className="text-[10px] text-stone-500 dark:text-zinc-500 text-center font-sans">
              🔒 Confidential. Your resume is never submitted to employers without your explicit consent.
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
