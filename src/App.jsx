import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StatutoryBar } from './components/StatutoryBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { JobApplyModal } from './components/JobApplyModal';
import { EmployerInquiryModal } from './components/EmployerInquiryModal';
import { CertificateLightbox } from './components/CertificateLightbox';
import { AppreciationLightbox } from './components/AppreciationLightbox';

// Pages
import { HomePage } from './pages/HomePage';
import { OverseasPage } from './pages/OverseasPage';
import { DomesticPage } from './pages/DomesticPage';
import { ImportExportAIPage } from './pages/ImportExportAIPage';
import { CeoPage } from './pages/CeoPage';
import { EmployerPage } from './pages/EmployerPage';
import { JobSeekerPage } from './pages/JobSeekerPage';
import { CredentialPage } from './pages/CredentialPage';
import { AppreciationPage } from './pages/AppreciationPage';
import { ContactPage } from './pages/ContactPage';

import { MessageCircle, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from './data/companyData';

export function App() {
  const [activePage, setActivePage] = useState('home');
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [employerModalOpen, setEmployerModalOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Dark/Light Mode Management (Device oriented with manual override)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light'; // Default to warm soothing cream
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Listen to OS device theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('theme_manual')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme_manual', 'true');
    setTheme(nextTheme);
  };

  // Sync with URL Hash for natural back/forward navigation and direct links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      const pageMap = {
        '': 'home',
        'home': 'home',
        'overseas': 'overseas',
        'overseas-employment': 'overseas',
        'domestic': 'domestic',
        'domestic-employment': 'domestic',
        'trade-ai': 'trade-ai',
        'import-export-ai': 'trade-ai',
        'ceo': 'ceo',
        'md-ceo': 'ceo',
        'employer': 'employer',
        'jobseeker': 'jobseeker',
        'job-seeker': 'jobseeker',
        'credential': 'credential',
        'appreciation': 'appreciation',
        'contact': 'contact'
      };
      if (pageMap[hash] !== undefined) {
        setActivePage(pageMap[hash]);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (newPage) => {
    setActivePage(newPage);
    window.location.hash = `#/${newPage}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openApplyModal = (job = null) => {
    setSelectedJobForApply(job);
    setApplyModalOpen(true);
  };

  const openEmployerModal = () => {
    setEmployerModalOpen(true);
  };

  const openCertificateModal = (cert) => {
    setSelectedCertificate(cert);
  };

  const openAppreciationModal = (letter) => {
    setSelectedLetter(letter);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomePage
            setActivePage={handlePageChange}
            onOpenApplyModal={() => openApplyModal(null)}
            onOpenEmployerModal={openEmployerModal}
            onOpenAppreciationModal={openAppreciationModal}
          />
        );
      case 'overseas':
        return (
          <OverseasPage
            setActivePage={handlePageChange}
            onOpenApplyModal={(job) => openApplyModal(job)}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'domestic':
        return (
          <DomesticPage
            setActivePage={handlePageChange}
            onOpenApplyModal={() => openApplyModal(null)}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'trade-ai':
        return (
          <ImportExportAIPage
            setActivePage={handlePageChange}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'ceo':
        return (
          <CeoPage
            setActivePage={handlePageChange}
            onOpenApplyModal={() => openApplyModal(null)}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'employer':
        return (
          <EmployerPage
            setActivePage={handlePageChange}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'jobseeker':
        return (
          <JobSeekerPage
            setActivePage={handlePageChange}
            onOpenApplyModal={(job) => openApplyModal(job)}
          />
        );
      case 'credential':
        return (
          <CredentialPage
            onOpenCertificateModal={openCertificateModal}
          />
        );
      case 'appreciation':
        return (
          <AppreciationPage
            onOpenAppreciationModal={openAppreciationModal}
            onOpenEmployerModal={openEmployerModal}
          />
        );
      case 'contact':
        return (
          <ContactPage />
        );
      default:
        return (
          <HomePage
            setActivePage={handlePageChange}
            onOpenApplyModal={() => openApplyModal(null)}
            onOpenEmployerModal={openEmployerModal}
            onOpenAppreciationModal={openAppreciationModal}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] dark:bg-black text-stone-900 dark:text-zinc-100 font-sans transition-colors duration-200">
      {/* Top Statutory Ticker */}
      <StatutoryBar />

      {/* Main Floating Navbar with Dark/Light Toggle */}
      <Navbar
        activePage={activePage}
        setActivePage={handlePageChange}
        onOpenApplyModal={() => openApplyModal(null)}
        onOpenEmployerModal={openEmployerModal}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Page Content with Transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate Footer */}
      <Footer
        setActivePage={handlePageChange}
        onOpenApplyModal={() => openApplyModal(null)}
        onOpenEmployerModal={openEmployerModal}
      />

      {/* Global Modals */}
      <JobApplyModal
        selectedJob={selectedJobForApply}
        isOpen={applyModalOpen}
        onClose={() => { setApplyModalOpen(false); setSelectedJobForApply(null); }}
      />

      <EmployerInquiryModal
        isOpen={employerModalOpen}
        onClose={() => setEmployerModalOpen(false)}
      />

      <CertificateLightbox
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <AppreciationLightbox
        letter={selectedLetter}
        onClose={() => setSelectedLetter(null)}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello%20ANB%20HR,%20I%20would%20like%20to%20inquire%20about%20recruitment%20services.`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center group"
        aria-label="Direct WhatsApp Chat"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-200 text-xs font-bold font-display px-0 group-hover:px-2">
          Chat with Recruiter
        </span>
      </a>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#f4efe6] dark:bg-zinc-900 border border-[#e2d8c7] dark:border-zinc-800 text-stone-700 dark:text-zinc-300 hover:text-black dark:hover:text-white shadow-lg transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default App;
