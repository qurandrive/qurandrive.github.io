import { APP_WEB_URL, SUPPORT_EMAIL } from '../data/content';
import { ComplianceTab } from './ComplianceHub';

interface FooterProps {
  onNavigateCompliance: (tab: ComplianceTab, hash: string) => void;
}

export function Footer({ onNavigateCompliance }: FooterProps) {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    window.history.replaceState(null, '', `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#0B0F14] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-white/10">
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-950 dark:text-white mb-1">
              Quran<span className="text-emerald-600 dark:text-emerald-400">Drive</span>
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Tilawah. Hifz. Tadabbur. Launch the live player at{' '}
              <a
                href={APP_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline underline-offset-4"
              >
                quran-drive.ai.studio
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#how-it-works"
              onClick={(e) => handleAnchor(e, 'how-it-works')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              How It Works
            </a>
            <a
              href="#platforms"
              onClick={(e) => handleAnchor(e, 'platforms')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Car &amp; Mobile
            </a>
            <a
              href="#support"
              onClick={(e) => handleAnchor(e, 'support')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Help &amp; Support
            </a>
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateCompliance('privacy', 'privacy');
              }}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <a
              href="#account-deletion"
              onClick={(e) => {
                e.preventDefault();
                onNavigateCompliance('account-deletion', 'account-deletion');
              }}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Data Deletion
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigateCompliance('terms', 'terms');
              }}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Terms
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 QuranDrive. All rights reserved.</p>
          <p>
            Developer Contact:{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-4"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
