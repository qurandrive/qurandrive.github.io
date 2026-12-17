import { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { STORE_REVIEW_URLS, SUPPORT_EMAIL } from '../data/content';

export type ComplianceTab = 'privacy' | 'account-deletion' | 'terms';

interface ComplianceHubProps {
  activeTab: ComplianceTab;
  onSelectTab: (tab: ComplianceTab) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ComplianceHub({ activeTab, onSelectTab }: ComplianceHubProps) {
  const [deletionEmail, setDeletionEmail] = useState('');
  const [deletionPlatform, setDeletionPlatform] = useState(
    'All Platforms (Web, iOS & Android)'
  );
  const [deletionConfirmed, setDeletionConfirmed] = useState(false);
  const [deletionError, setDeletionError] = useState<string | null>(null);
  const [deletionReceipt, setDeletionReceipt] = useState<{
    id: string;
    email: string;
    platform: string;
  } | null>(null);

  const [showStoreGuide, setShowStoreGuide] = useState(false);
  const [copiedUrlIndex, setCopiedUrlIndex] = useState<number | null>(null);

  const handleTabSwitch = (tab: ComplianceTab) => {
    onSelectTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
  };

  const handleDeletionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDeletionError(null);

    if (!EMAIL_REGEX.test(deletionEmail.trim())) {
      setDeletionError('Please enter a valid contact email for confirmation.');
      return;
    }
    if (!deletionConfirmed) {
      setDeletionError(
        'Please confirm that you understand local or support-record deletion is permanent.'
      );
      return;
    }

    const reqId = `DEL-${Math.floor(100000 + Math.random() * 900000)}`;
    setDeletionReceipt({
      id: reqId,
      email: deletionEmail.trim(),
      platform: deletionPlatform,
    });
    setDeletionEmail('');
    setDeletionConfirmed(false);
  };

  const copySubmissionUrl = async (hash: string, idx: number) => {
    const baseUrl = window.location.origin + window.location.pathname;
    const fullUrl = hash ? `${baseUrl}${hash}` : baseUrl;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrlIndex(idx);
      setTimeout(() => setCopiedUrlIndex(null), 2000);
    } catch {
      setCopiedUrlIndex(null);
    }
  };

  return (
    <section
      id="compliance"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-[#0B0F14] border-b border-slate-200 dark:border-white/10 relative"
    >
      <span id="privacy" className="absolute -top-16" aria-hidden="true" />
      <span id="account-deletion" className="absolute -top-16" aria-hidden="true" />
      <span id="terms" className="absolute -top-16" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
              Legal &amp; Store Compliance
            </p>
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-3"
              style={{ textWrap: 'balance' }}
            >
              Privacy Policy, Data Reset &amp; Terms.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Full transparency into QuranDrive&apos;s device-only storage model, CarPlay and
              audio permissions, and data deletion procedures for App Store and Google Play
              review.
            </p>
          </div>

          {/* Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Compliance documents"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#131922] rounded-xl border border-slate-200 dark:border-white/10 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'privacy'}
              onClick={() => handleTabSwitch('privacy')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                activeTab === 'privacy'
                  ? 'bg-white dark:bg-[#1F2937] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'account-deletion'}
              onClick={() => handleTabSwitch('account-deletion')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                activeTab === 'account-deletion'
                  ? 'bg-white dark:bg-[#1F2937] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              Data Deletion &amp; Reset
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'terms'}
              onClick={() => handleTabSwitch('terms')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                activeTab === 'terms'
                  ? 'bg-white dark:bg-[#1F2937] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              Terms of Service
            </button>
          </div>
        </div>

        {/* Tab Panel */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] p-6 sm:p-10">
          {activeTab === 'privacy' && (
            <div role="tabpanel" aria-label="Privacy Policy" className="max-w-3xl space-y-8">
              <div className="pb-6 border-b border-slate-200 dark:border-white/10">
                <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-2">
                  QuranDrive Privacy Policy
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Effective Date: December 17, 2026 · Applies to QuranDrive on iOS, Apple
                  CarPlay, Android, Android Auto, and Web (quran-drive.ai.studio)
                </p>
              </div>

              <div className="space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    1. Zero-Account, Device-Only Architecture
                  </h4>
                  <p>
                    QuranDrive does not require registration, login, or an external cloud
                    account. Your memorized Ayah checkpoints, listening history, Hifz loop
                    presets, and weekly consistency goals are stored strictly locally on your
                    device. We do not maintain a remote database of user profiles.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    2. Device &amp; Vehicle Permissions
                  </h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong className="font-semibold text-slate-950 dark:text-white">
                        Background Audio &amp; MediaSession:
                      </strong>{' '}
                      Used solely to play Quranic recitations and spoken Tafsir narration
                      while your screen is locked or connected to Apple CarPlay, Android Auto,
                      or Bluetooth steering-wheel controls.
                    </li>
                    <li>
                      <strong className="font-semibold text-slate-950 dark:text-white">
                        Local Offline Audio Storage:
                      </strong>{' '}
                      Used solely to cache Surah audio segments you explicitly download for
                      offline driving commutes.
                    </li>
                    <li>
                      <strong className="font-semibold text-slate-950 dark:text-white">
                        Optional JSON Backup Export / Import:
                      </strong>{' '}
                      When you choose to back up your Hifz progress, the app generates a local
                      JSON file under your direct control.
                    </li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    3. Zero Advertising &amp; Zero Tracking
                  </h4>
                  <p>
                    QuranDrive contains no third-party advertising SDKs, no behavioral
                    analytics trackers, and does not sell or share personal information with
                    any third party. We do not track users across other apps or websites.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    4. Audio &amp; Text Network Requests
                  </h4>
                  <p>
                    When streaming recitations or downloading Surahs for offline playback, your
                    device requests standard Quranic text and audio files over encrypted HTTPS.
                    No personal identifiers or tracking cookies are attached to these audio
                    requests.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    5. Children&apos;s Privacy
                  </h4>
                  <p>
                    QuranDrive is safe for learners of all ages. Because the app collects no
                    account credentials, location data, or behavioral profiles, it complies
                    with COPPA and global children&apos;s privacy standards.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    6. Contact &amp; Privacy Inquiries
                  </h4>
                  <p>
                    For any privacy questions or data deletion assistance, visit our{' '}
                    <button
                      type="button"
                      onClick={() => handleTabSwitch('account-deletion')}
                      className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-4 cursor-pointer"
                    >
                      Data Deletion &amp; Reset
                    </button>{' '}
                    section or email{' '}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-4"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'account-deletion' && (
            <div
              role="tabpanel"
              aria-label="Data Deletion and Reset"
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="pb-5 border-b border-slate-200 dark:border-white/10">
                  <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-2">
                    Account &amp; Data Deletion Policy
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    QuranDrive operates without user accounts or cloud user databases—your
                    Hifz progress never leaves your device unless you manually export a
                    backup. In accordance with Apple App Store Guideline 5.1.1(v) and Google
                    Play Data Safety rules, here is how to permanently erase all app data.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white">
                    Option 1: Erase All Local Progress Inside the App
                  </h4>
                  <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    <li>Open QuranDrive on iOS, Android, or Web.</li>
                    <li>
                      Open the <strong className="font-semibold">Progress</strong> tab to
                      reset individual Surah memorization records, or clear downloaded Surah
                      audio from your device storage.
                    </li>
                    <li>
                      Uninstalling the iOS/Android app or clearing site storage immediately
                      removes all remaining local preferences and audio caches.
                    </li>
                  </ol>
                </div>

                <div className="space-y-3">
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white">
                    Data Storage &amp; Deletion Schedule
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F14]">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                        <tr>
                          <th className="py-3 px-4 font-semibold">Data Type</th>
                          <th className="py-3 px-4 font-semibold">Storage Location</th>
                          <th className="py-3 px-4 font-semibold">Deletion Timeframe</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                        <tr>
                          <td className="py-3 px-4 font-medium text-slate-950 dark:text-white">
                            Cloud User Accounts
                          </td>
                          <td className="py-3 px-4">None collected</td>
                          <td className="py-3 px-4 font-mono tabular-nums">N/A (0 stored)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-slate-950 dark:text-white">
                            Memorized Ayahs &amp; Streak Goals
                          </td>
                          <td className="py-3 px-4">On-device local storage</td>
                          <td className="py-3 px-4 font-mono tabular-nums">Immediate</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-slate-950 dark:text-white">
                            Offline Surah Audio Cache
                          </td>
                          <td className="py-3 px-4">On-device cache</td>
                          <td className="py-3 px-4 font-mono tabular-nums">Immediate</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-slate-950 dark:text-white">
                            Support Email Correspondence
                          </td>
                          <td className="py-3 px-4">Developer inbox (if emailed)</td>
                          <td className="py-3 px-4 font-mono tabular-nums">Within 7 days</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right: Support/Privacy Correspondence Deletion Request Form */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F14] p-6">
                  <h4 className="text-lg font-bold text-slate-950 dark:text-white mb-1.5">
                    Option 2: Request Support Record Deletion
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5">
                    If you previously contacted support via email and want all support
                    correspondence erased, submit your request here.
                  </p>

                  {deletionReceipt ? (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-950 dark:text-white">
                            Deletion request logged
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                            Reference{' '}
                            <span className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
                              {deletionReceipt.id}
                            </span>{' '}
                            for {deletionReceipt.email}.
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Send the confirmation message below to {SUPPORT_EMAIL} so we can
                        verify and purge any support correspondence within 7 days.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <a
                          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                            `[${deletionReceipt.id}] QuranDrive Data Deletion Request`
                          )}&body=${encodeURIComponent(
                            `Deletion Request ID: ${deletionReceipt.id}\nContact Email: ${deletionReceipt.email}\nScope: ${deletionReceipt.platform}\n\nPlease erase any support records associated with this email.`
                          )}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-500 transition-colors"
                        >
                          <span>Confirm via Email</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setDeletionReceipt(null)}
                          className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#131922] border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
                        >
                          New Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleDeletionSubmit} noValidate className="space-y-4">
                      {deletionError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{deletionError}</span>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="deletion-email"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="deletion-email"
                          type="email"
                          required
                          value={deletionEmail}
                          onChange={(e) => setDeletionEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#131922] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="deletion-platform"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Platform Scope
                        </label>
                        <select
                          id="deletion-platform"
                          value={deletionPlatform}
                          onChange={(e) => setDeletionPlatform(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-white dark:bg-[#131922] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        >
                          <option value="All Platforms (Web, iOS & Android)">
                            All Platforms (Web, iOS &amp; Android)
                          </option>
                          <option value="Support Correspondence Only">
                            Support Correspondence Only
                          </option>
                        </select>
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={deletionConfirmed}
                          onChange={(e) => setDeletionConfirmed(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-white/20 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>
                          I understand this deletion request permanently removes any
                          associated support records.
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-slate-900 dark:bg-emerald-600 rounded-xl hover:bg-slate-800 dark:hover:bg-emerald-500 transition-colors cursor-pointer min-h-[44px]"
                      >
                        Request Permanent Data Deletion
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div role="tabpanel" aria-label="Terms of Service" className="max-w-3xl space-y-8">
              <div className="pb-6 border-b border-slate-200 dark:border-white/10">
                <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-2">
                  Terms of Service &amp; Safety Notice
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Effective Date: December 17, 2026 · QuranDrive
                </p>
              </div>

              <div className="space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    1. Safe Driving &amp; Hands-Free Usage
                  </h4>
                  <p>
                    QuranDrive is designed to support hands-free audio memorization via Apple
                    CarPlay, Android Auto, and steering-wheel controls. Always obey local
                    traffic laws and never read long passages or modify detailed settings on
                    your mobile screen while operating a moving vehicle. Configure your Surah
                    range and Hifz loop preset before driving.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    2. Quranic Text, Recitations &amp; Tafsir Attribution
                  </h4>
                  <p>
                    Quranic script, word-by-word lexical meanings, 11 whole-Quran recitations,
                    and 8 classical Tafsir editions are provided from verified open Islamic
                    digital archives for personal Tilawah, Hifz, and Tadabbur. Please report
                    any text or audio timestamp discrepancy through our Support Center.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    3. Apple App Store &amp; Google Play Terms
                  </h4>
                  <p>
                    When downloaded via the Apple App Store or Google Play Store, your license
                    is governed by Apple&apos;s Standard End User License Agreement (EULA) or
                    Google Play Terms of Service. All support and maintenance are provided
                    exclusively by the QuranDrive developer.
                  </p>
                </section>

                <section>
                  <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    4. Developer Contact
                  </h4>
                  <p>
                    Reach the QuranDrive team anytime at{' '}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-4"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Store Submission URL Reference */}
        <div className="mt-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] overflow-hidden">
          <button
            type="button"
            aria-expanded={showStoreGuide}
            onClick={() => setShowStoreGuide((prev) => !prev)}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-sm font-semibold text-slate-950 dark:text-white">
                App Store Connect &amp; Google Play Console URL Reference
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Copy these direct section URLs when submitting QuranDrive to Apple App Store
                and Google Play Console.
              </p>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                showStoreGuide ? 'rotate-180 text-emerald-500' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showStoreGuide && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200 dark:border-white/10 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-white/10">
                  <tr>
                    <th className="py-2.5 pr-4 font-semibold">Store Field</th>
                    <th className="py-2.5 pr-4 font-semibold">Deep Link Path</th>
                    <th className="py-2.5 pr-4 font-semibold">Review Requirement Met</th>
                    <th className="py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                  {STORE_REVIEW_URLS.map((item, idx) => (
                    <tr key={item.field}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-950 dark:text-white">
                          {item.field}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.store}
                        </p>
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        {item.hash || '/'}
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400 max-w-md">
                        {item.purpose}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => copySubmissionUrl(item.hash, idx)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copiedUrlIndex === idx ? (
                            <>
                              <Check
                                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy URL</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-950 dark:text-white">
                    GitHub Pages Single-File Export
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Download this complete website as a self-contained <code className="font-mono">index.html</code> file ready to upload to GitHub Pages.
                  </p>
                </div>
                <a
                  href="./qurandrive-website.html"
                  download="index.html"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download index.html</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
