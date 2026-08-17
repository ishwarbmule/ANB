import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronDown, Globe, Building2, Sparkles, 
  ShieldCheck, FileText, ArrowRight, ArrowUpRight, Sun, Moon, 
  Award, Mail, Phone, MapPin, UserCheck, Briefcase 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Navbar = ({ activePage, setActivePage, onOpenApplyModal, onOpenEmployerModal, theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'home', label: 'Overview' },
    { 
      id: 'services', 
      label: 'Practices', 
      isDropdown: true,
      children: [
        { id: 'overseas', label: 'Overseas Mobilization', desc: 'MEA-Approved (South Korea Shipyards & GCC EPC)', code: 'MEA//B-2204', icon: Globe, color: '#0E75C6', badgeBg: 'bg-blue-50 dark:bg-blue-500/10' },
        { id: 'domestic', label: 'Executive Search (India)', desc: 'PAN-India Leadership across 16+ Sectors', code: 'DOMESTIC//SEARCH', icon: Building2, color: '#E91B27', badgeBg: 'bg-red-50 dark:bg-red-500/10' },
        { id: 'trade-ai', label: 'Global Trade & Industrial AI', desc: '6-Continents Logistics & Predictive Quality', code: 'TRADE//AI', icon: Sparkles, color: '#D4B202', badgeBg: 'bg-amber-50 dark:bg-amber-500/10' },
      ]
    },
    { id: 'ceo', label: 'Leadership' },
    { id: 'employer', label: 'For Enterprise' },
    { id: 'jobseeker', label: 'Candidates' },
    { id: 'credential', label: 'Licences' },
    { id: 'appreciation', label: 'Letters' },
    { id: 'contact', label: 'Offices' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    setServicesOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-200 ${
      isScrolled 
        ? 'bg-[#faf7f2]/95 dark:bg-black/95 backdrop-blur-xl border-b border-[#e7e0d3] dark:border-white/[0.08] shadow-md py-2.5 sm:py-3' 
        : 'bg-[#faf7f2]/90 dark:bg-black/75 backdrop-blur-md border-b border-[#e7e0d3]/80 dark:border-white/[0.05] py-3 sm:py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
        >
          <img 
            src="/images/logo.png" 
            alt="ANB HR" 
            className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-sm sm:text-base md:text-lg text-stone-950 dark:text-white tracking-tight leading-none flex items-center gap-1">
              <span className="text-[#0E75C6]">anb</span> 
              <span className="text-[#E91B27] font-bold">/</span> 
              <span>global</span>
            </span>
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider sm:tracking-widest text-[#0E75C6] dark:text-[#3894DB] font-bold mt-0.5 whitespace-nowrap flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E91B27]" />
              Govt. MEA Licensed
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 bg-[#f0e9dc] dark:bg-zinc-900/60 p-1 rounded-full border border-[#e2d7c5] dark:border-white/[0.06]">
          {navLinks.map((item) => {
            if (item.isDropdown) {
              const isChildActive = item.children.some(c => c.id === activePage);
              return (
                <div 
                  key={item.id} 
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                      isChildActive 
                        ? 'text-white bg-[#0E75C6] shadow-sm font-bold' 
                        : 'text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-150 ${servicesOpen ? 'rotate-180 text-white' : 'text-stone-400'}`} />
                  </button>

                  {/* Dropdown Bento Box */}
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full pt-2 w-88 z-50"
                      >
                        <div className="p-2 rounded-2xl bg-white dark:bg-[#0c0c0e] border-2 border-[#0E75C6]/30 dark:border-white/10 shadow-2xl space-y-1">
                          {item.children.map((child) => {
                            const IconComponent = child.icon;
                            return (
                              <button
                                key={child.id}
                                onClick={() => handleNavClick(child.id)}
                                className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group ${
                                  activePage === child.id 
                                    ? 'bg-[#f4efe6] dark:bg-white/10 text-stone-950 dark:text-white border border-[#0E75C6]/40' 
                                    : 'hover:bg-[#fbf9f5] dark:hover:bg-zinc-900/80 text-stone-700 dark:text-zinc-300 hover:text-black dark:hover:text-white'
                                }`}
                              >
                                <div 
                                  className="p-2 rounded-lg shrink-0 text-white transition-transform group-hover:scale-105"
                                  style={{ backgroundColor: child.color }}
                                >
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold font-display text-stone-950 dark:text-white truncate group-hover:text-[#0E75C6] transition-colors">
                                      {child.label}
                                    </span>
                                    <span 
                                      className="font-mono text-[9px] shrink-0 ml-1 font-bold px-1.5 py-0.5 rounded"
                                      style={{ color: child.color }}
                                    >
                                      {child.code}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-stone-500 dark:text-zinc-400 font-normal leading-tight mt-0.5">
                                    {child.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive 
                    ? 'text-white bg-[#0E75C6] shadow-sm font-bold' 
                    : 'text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Theme Switcher & Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          
          {/* Theme Switcher Button with Golden Sun Icon */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-full text-stone-700 dark:text-zinc-300 hover:text-[#0E75C6] dark:hover:text-white hover:bg-[#f0e9dc] dark:hover:bg-zinc-800 transition-colors border border-[#e2d7c5] dark:border-white/10 shrink-0"
            title={theme === 'dark' ? 'Switch to Creamy Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FDD504]" />
            ) : (
              <Moon className="w-4 h-4 text-[#0E75C6]" />
            )}
          </button>

          {/* SUBMIT_CV button with ANB Crimson Red Accent */}
          <button
            onClick={onOpenApplyModal}
            className="hidden sm:inline-flex px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-xs font-bold text-[#E91B27] dark:text-[#F04C56] hover:text-white hover:bg-[#E91B27] border-2 border-[#E91B27]/40 bg-white dark:bg-zinc-900/80 transition-all font-mono whitespace-nowrap shadow-sm"
          >
            SUBMIT_CV
          </button>

          {/* Hire Talent button with Signature ANB Royal Blue */}
          <button
            onClick={onOpenEmployerModal}
            className="hidden md:inline-flex px-4 sm:px-4.5 py-1.5 sm:py-2 rounded-full text-xs font-bold text-white bg-[#0E75C6] hover:bg-[#0A5A9A] transition-all shadow-md shadow-blue-500/25 items-center gap-1 font-display whitespace-nowrap"
          >
            <span>Hire Talent</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-stone-700 dark:text-zinc-400 hover:text-[#0E75C6] dark:hover:text-white rounded-xl hover:bg-[#f0e9dc] dark:hover:bg-zinc-900 transition-colors border border-[#e0d6c5] dark:border-white/10 ml-1"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#0E75C6]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Full-Screen Responsive Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 58px)' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden fixed top-[58px] left-0 right-0 bottom-0 bg-[#faf7f2] dark:bg-[#09090b] border-t border-[#e7e0d3] dark:border-white/10 z-50 flex flex-col justify-between overflow-y-auto px-4 py-6 shadow-2xl"
          >
            <div className="space-y-4 max-w-lg mx-auto w-full">
              
              {/* Practices Section */}
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#0E75C6] dark:text-[#3894DB] px-3 font-bold">
                  // CORE PRACTICES
                </span>
                <div className="grid grid-cols-1 gap-1.5 pt-1">
                  <button
                    onClick={() => handleNavClick('overseas')}
                    className={`w-full text-left p-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all ${
                      activePage === 'overseas' ? 'bg-[#0E75C6] text-white' : 'bg-white dark:bg-zinc-950/60 text-stone-800 dark:text-zinc-200 border-l-4 border-l-[#0E75C6]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-[#0E75C6]" />
                      <span>Overseas Mobilization (MEA RC B-2204)</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleNavClick('domestic')}
                    className={`w-full text-left p-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all ${
                      activePage === 'domestic' ? 'bg-[#E91B27] text-white' : 'bg-white dark:bg-zinc-950/60 text-stone-800 dark:text-zinc-200 border-l-4 border-l-[#E91B27]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-4 h-4 text-[#E91B27]" />
                      <span>Domestic Search (16+ Sectors)</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleNavClick('trade-ai')}
                    className={`w-full text-left p-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all ${
                      activePage === 'trade-ai' ? 'bg-amber-600 text-white' : 'bg-white dark:bg-zinc-950/60 text-stone-800 dark:text-zinc-200 border-l-4 border-l-[#FDD504]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#D4B202] dark:text-[#FDD504]" />
                      <span>Global Trade (IEC) & Industrial AI</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Navigation Grid */}
              <div className="space-y-1 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400 dark:text-zinc-500 px-3 font-semibold">
                  // DIRECTORY
                </span>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button onClick={() => handleNavClick('home')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    Overview
                  </button>
                  <button onClick={() => handleNavClick('ceo')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    Leadership
                  </button>
                  <button onClick={() => handleNavClick('employer')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    For Enterprise
                  </button>
                  <button onClick={() => handleNavClick('jobseeker')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    Candidates
                  </button>
                  <button onClick={() => handleNavClick('credential')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    Statutory Licences
                  </button>
                  <button onClick={() => handleNavClick('appreciation')} className="text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:text-[#0E75C6]">
                    Client Letters
                  </button>
                  <button onClick={() => handleNavClick('contact')} className="col-span-2 text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-[#e7e0d3] dark:border-white/[0.06] text-xs font-semibold text-stone-800 dark:text-zinc-200 flex items-center justify-between hover:text-[#0E75C6]">
                    <span>Global Offices & Desks</span>
                    <MapPin className="w-3.5 h-3.5 text-[#0E75C6]" />
                  </button>
                </div>
              </div>

            </div>

            {/* Mobile Action Triggers */}
            <div className="pt-6 border-t border-[#e7e0d3] dark:border-white/10 max-w-lg mx-auto w-full space-y-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenEmployerModal(); }}
                className="w-full py-3 rounded-full text-xs font-bold text-white bg-[#0E75C6] hover:bg-[#0A5A9A] text-center font-display shadow-lg shadow-blue-500/25 flex items-center justify-center gap-1.5"
              >
                <span>Hire Technical Talent</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenApplyModal(); }}
                className="w-full py-3 rounded-full text-xs font-bold text-[#E91B27] bg-white dark:bg-zinc-900 border-2 border-[#E91B27]/40 text-center font-mono"
              >
                SUBMIT_CANDIDATE_CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
