import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Search, ExternalLink, Award, CheckCircle2, 
  Terminal, Filter, FileText 
} from 'lucide-react';
import { COMPANY_CREDENTIALS, COMPANY_INFO } from '../data/companyData';

export const CredentialPage = ({ onOpenCertificateModal }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['ALL', 'MEA Registration', 'Statutory Corporate', 'International QMS', 'Industry Certifications'];

  const filteredCredentials = COMPANY_CREDENTIALS.filter(c => {
    const matchesCat = selectedCategory === 'ALL' || c.category === selectedCategory;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="relative min-h-screen pt-8 pb-24 bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 selection:bg-[#0E75C6] selection:text-white transition-colors duration-200">
      
      {/* PAGE HEADER */}
      <section className="relative py-10 sm:py-16 lg:py-20 border-b border-[#e7e0d3] dark:border-white/[0.08] together-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          
          <div className="flex justify-start mb-3 sm:mb-4">
            <span className="mono-tag text-[#0E75C6] dark:text-[#3894DB] border-[#0E75C6]/30 bg-blue-50 dark:bg-blue-500/5">
              STATUTORY_REGISTRY // 30+ OFFICIAL LICENCES
            </span>
          </div>

          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white font-display tracking-tight leading-[1.18] sm:leading-[1.12]">
              Official Statutory Credentials & Accreditations Repository.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-stone-600 dark:text-zinc-400 font-normal leading-relaxed">
              Every licence, certificate of incorporation, MEA registration, and ISO QMS accreditation verifying our legal authority to execute domestic executive search and overseas workforce deployment.
            </p>
          </div>

        </div>
      </section>

      {/* SEARCH & CATEGORY FILTER */}
      <section className="py-8 sm:py-12 bg-[#faf7f2] dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-12">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#0E75C6] text-white font-bold shadow-md shadow-blue-500/20'
                      : 'bg-[#f4efe6] dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] border border-[#e0d6c5] dark:border-white/10'
                  }`}
                >
                  {cat === 'ALL' ? `ALL_CREDENTIALS (${COMPANY_CREDENTIALS.length})` : cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="w-full md:w-72">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search certificate records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#f4efe6] dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/10 text-xs font-mono text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#0E75C6]"
                />
              </div>
            </div>

          </div>

          {/* CERTIFICATE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filteredCredentials.map((cert) => (
              <div
                key={cert.id}
                onClick={() => onOpenCertificateModal(cert)}
                className="bento-card p-3 sm:p-4 cursor-pointer group flex flex-col justify-between space-y-2.5 sm:space-y-3 hover:border-[#0E75C6]"
              >
                {/* Thumbnail Container */}
                <div className="aspect-[3/4] w-full rounded-lg overflow-hidden bg-white dark:bg-zinc-950 border border-[#e0d6c5] dark:border-white/[0.08] relative p-1.5 flex items-center justify-center">
                  <img
                    src={cert.file}
                    alt={cert.name}
                    className="max-h-full max-w-full object-contain rounded group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      e.target.src = "/images/iso-logo.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-stone-900/60 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[11px] font-mono font-bold text-white uppercase px-2.5 py-1 rounded-full bg-[#0E75C6] shadow-sm">
                      INSPECT
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-[#0E75C6] dark:text-[#3894DB] font-semibold block truncate">
                    {cert.category}
                  </span>
                  <h4 className="text-xs font-bold text-stone-950 dark:text-white font-display line-clamp-2 leading-tight group-hover:text-[#0E75C6] transition-colors">
                    {cert.name}
                  </h4>
                </div>

                <div className="pt-2 border-t border-[#e7e0d3] dark:border-white/[0.06] font-mono text-[10px] text-stone-500 flex items-center justify-between">
                  <span>#{cert.id}</span>
                  <ExternalLink className="w-3 h-3 text-stone-400 group-hover:text-[#0E75C6]" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
