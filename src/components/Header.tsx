import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { APP_WEB_URL } from '../data/content';
import { ComplianceTab } from './ComplianceHub';

interface HeaderProps {
  onNavigateCompliance: (tab: ComplianceTab, hash: string) => void;
}

export function Header({ onNavigateCompliance }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    complianceTab?: ComplianceTab
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (complianceTab) {
      onNavigateCompliance(complianceTab, targetId);
    } else {
      window.history.replaceState(null, '', `#${targetId}`);
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0B0F14]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="text-lg font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 rounded-sm"
        >
          Quran<span className="text-emerald-600 dark:text-emerald-400">Drive</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#how-it-works"
            onClick={(e) => handleLinkClick(e, 'how-it-works')}
            className="hover:text-slate-950 dark:hover:text-white hover:underline underline-offset-4 decoration-emerald-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#platforms"
            onClick={(e) => handleLinkClick(e, 'platforms')}
            className="hover:text-slate-950 dark:hover:text-white hover:underline underline-offset-4 decoration-emerald-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            Car &amp; Mobile
          </a>
          <a
            href="#support"
            onClick={(e) => handleLinkClick(e, 'support')}
            className="hover:text-slate-950 dark:hover:text-white hover:underline underline-offset-4 decoration-emerald-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            Help &amp; Support
          </a>
          <a
            href="#privacy"
            onClick={(e) => handleLinkClick(e, 'privacy', 'privacy')}
            className="hover:text-slate-950 dark:hover:text-white hover:underline underline-offset-4 decoration-emerald-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            Privacy &amp; Data
          </a>
        </nav>

        {/* Zone 3: 1 primary action + mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={APP_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <span>Open Web Player</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A222D] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F14] px-4 py-3 flex flex-col"
        >
          <a
            href="#how-it-works"
            onClick={(e) => handleLinkClick(e, 'how-it-works')}
            className="py-3 text-sm font-medium text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-white/5"
          >
            How It Works
          </a>
          <a
            href="#platforms"
            onClick={(e) => handleLinkClick(e, 'platforms')}
            className="py-3 text-sm font-medium text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-white/5"
          >
            Car &amp; Mobile
          </a>
          <a
            href="#support"
            onClick={(e) => handleLinkClick(e, 'support')}
            className="py-3 text-sm font-medium text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-white/5"
          >
            Help &amp; Support
          </a>
          <a
            href="#privacy"
            onClick={(e) => handleLinkClick(e, 'privacy', 'privacy')}
            className="py-3 text-sm font-medium text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-white/5"
          >
            Privacy Policy
          </a>
          <a
            href="#account-deletion"
            onClick={(e) => handleLinkClick(e, 'account-deletion', 'account-deletion')}
            className="py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Data Reset &amp; Deletion
          </a>
        </nav>
      )}
    </header>
  );
}
