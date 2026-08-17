import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ShieldCheck, Download, CheckCircle2, Terminal } from 'lucide-react';

export const CertificateLightbox = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 dark:bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bento-card max-w-4xl w-full p-6 relative bg-[#faf7f2] dark:bg-[#09090b] border-2 border-[#0E75C6]/40 shadow-2xl text-stone-900 dark:text-zinc-100 font-mono text-xs max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-500 dark:text-zinc-400 hover:text-[#0E75C6] rounded-lg hover:bg-[#f0e9dc] dark:hover:bg-zinc-900 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Certificate Image Scan */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-950 rounded-xl p-3 border border-[#e0d6c5] dark:border-white/[0.08] flex items-center justify-center max-h-[65vh] overflow-hidden">
            <img
              src={certificate.file}
              alt={certificate.name}
              className="max-h-[60vh] w-auto object-contain rounded"
              onError={(e) => {
                e.target.src = "/images/iso-logo.jpg";
              }}
            />
          </div>

          {/* Certificate Details */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="space-y-1">
              <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/20 bg-blue-50 dark:bg-blue-500/5">
                {certificate.category}
              </span>
              <h3 className="text-xl font-bold text-stone-950 dark:text-white font-display mt-2">
                {certificate.name}
              </h3>
            </div>

            <p className="text-xs text-stone-600 dark:text-zinc-300 font-sans leading-relaxed">
              {certificate.desc}
            </p>

            <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/[0.06] space-y-1.5 text-[11px] text-stone-600 dark:text-zinc-400">
              <div className="flex justify-between">
                <span className="text-stone-400 dark:text-zinc-500">RECORD_ID:</span>
                <span className="text-stone-900 dark:text-white">#{certificate.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 dark:text-zinc-500">VERIFICATION:</span>
                <span className="text-[#0E75C6] dark:text-[#3894DB] font-bold">100% STATUTORY AUDITED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 dark:text-zinc-500">JURISDICTION:</span>
                <span className="text-stone-800 dark:text-zinc-300">Govt. of India & Global QMS</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={certificate.file}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-full bg-[#0E75C6] hover:bg-[#0A5A9A] text-white font-bold text-xs uppercase tracking-wider text-center transition-all font-display flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20"
              >
                <span>Open Full Original File</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={onClose}
                className="w-full py-2 rounded-full bg-white dark:bg-zinc-900 hover:bg-[#f0e9dc] dark:hover:bg-zinc-800 text-stone-700 dark:text-zinc-300 text-xs border border-[#e0d6c5] dark:border-white/10 text-center"
              >
                CLOSE_INSPECTOR
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
