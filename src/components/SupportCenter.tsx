import { useState } from 'react';
import {
  Search,
  ChevronDown,
  Mail,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategory,
  SUPPORT_EMAIL,
} from '../data/content';

interface SupportFormState {
  name: string;
  email: string;
  platform:
    | 'iOS / Apple CarPlay'
    | 'Android / Android Auto'
    | 'Web (quran-drive.ai.studio)';
  topic: string;
  message: string;
}

const INITIAL_FORM: SupportFormState = {
  name: '',
  email: '',
  platform: 'iOS / Apple CarPlay',
  topic: 'CarPlay / Android Auto & Steering Controls',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SupportCenter() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [form, setForm] = useState<SupportFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<{
    id: string;
    email: string;
    platform: string;
    topic: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !normalizedQuery ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      (item.steps &&
        item.steps.some((step) => step.toLowerCase().includes(normalizedQuery)));
    return matchesCategory && matchesSearch;
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!form.name.trim()) {
      setFormError('Please enter your name so our support team can address you.');
      return;
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      setFormError('Please enter a valid email address for our reply.');
      return;
    }
    if (form.message.trim().length < 15) {
      setFormError(
        'Please describe your question or vehicle/device setup in at least 15 characters.'
      );
      return;
    }

    const ticketId = `QD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      id: ticketId,
      email: form.email.trim(),
      platform: form.platform,
      topic: form.topic,
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);
  };

  const buildMailtoHref = (ticket?: {
    id: string;
    platform: string;
    topic: string;
    message: string;
  }) => {
    if (!ticket) {
      return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
        'QuranDrive Support Request'
      )}`;
    }
    const subject = `[${ticket.id}] QuranDrive Support — ${ticket.topic}`;
    const body = `Ticket Reference: ${ticket.id}\nPlatform: ${ticket.platform}\nTopic: ${ticket.topic}\n\nDetails:\n${ticket.message}`;
    return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="support"
      className="py-16 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E131B]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
              Help &amp; Support Center
            </p>
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-3"
              style={{ textWrap: 'balance' }}
            >
              CarPlay, audio loop &amp; device support.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Troubleshooting guides for iOS, Android, CarPlay, Android Auto, and offline
              Surah downloads, plus direct developer assistance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm shrink-0">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#131922] border border-slate-200 dark:border-white/10">
              <Mail
                className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span className="text-slate-600 dark:text-slate-400">Support:</span>
              <a
                href={buildMailtoHref()}
                className="font-medium text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-4 decoration-slate-300 dark:decoration-white/20"
              >
                {SUPPORT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy support email address"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-200/70 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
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
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Two-column layout: FAQ Knowledge Base (7 cols) + Contact Form (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Searchable FAQ & Troubleshooting */}
          <div className="lg:col-span-7">
            <div className="mb-6 space-y-4">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="faq-search" className="sr-only">
                  Search help articles and troubleshooting steps
                </label>
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search help topics (e.g., CarPlay, Echo Pause, offline, tafsir, backup)..."
                  className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 dark:bg-[#131922] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors"
                />
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#131922] border border-slate-200/80 dark:border-white/10 rounded-xl"
                role="tablist"
                aria-label="Filter support topics"
              >
                {FAQ_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                        isActive
                          ? 'bg-white dark:bg-[#1F2937] text-slate-950 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131922] p-8 text-center">
                <p className="text-base font-semibold text-slate-950 dark:text-white mb-1">
                  No matching help articles found
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Try clearing your search filter or send your question directly using the
                  support form.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 rounded-lg hover:bg-emerald-500/25 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131922] divide-y divide-slate-200 dark:divide-white/10 overflow-hidden">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                        }
                        className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-500"
                      >
                        <div>
                          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1">
                            {faq.categoryLabel}
                          </p>
                          <p className="text-base font-semibold text-slate-950 dark:text-white leading-snug">
                            {faq.question}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-emerald-500' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                          <p>{faq.answer}</p>
                          {faq.steps && (
                            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 pt-1">
                              {faq.steps.map((step, idx) => (
                                <li key={idx}>{step}</li>
                              ))}
                            </ol>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Direct Contact & Support Ticket Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131922] p-6 sm:p-7">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-1.5">
                  Contact Developer Support
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Average response time: 24–48 business hours for iOS, Apple CarPlay,
                  Android, Android Auto, and Web users.
                </p>
              </div>

              {submittedTicket ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-semibold text-slate-950 dark:text-white">
                        Support request prepared
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Reference{' '}
                        <span className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
                          {submittedTicket.id}
                        </span>{' '}
                        for {submittedTicket.platform}.
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Click below to send this pre-filled message from your email app
                    directly to {SUPPORT_EMAIL}.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildMailtoHref(submittedTicket)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-500 transition-colors whitespace-nowrap"
                    >
                      <span>Send via Email App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="support-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="support-platform"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Platform
                      </label>
                      <select
                        id="support-platform"
                        value={form.platform}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            platform: e.target.value as SupportFormState['platform'],
                          })
                        }
                        className="w-full px-3 py-2.5 text-sm bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      >
                        <option value="iOS / Apple CarPlay">iOS / Apple CarPlay</option>
                        <option value="Android / Android Auto">
                          Android / Android Auto
                        </option>
                        <option value="Web (quran-drive.ai.studio)">
                          Web (quran-drive.ai.studio)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="support-topic"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Topic
                      </label>
                      <select
                        id="support-topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      >
                        <option value="CarPlay / Android Auto & Steering Controls">
                          CarPlay / Android Auto
                        </option>
                        <option value="Hifz Loops, Echo Pause & Chain Link">
                          Hifz Loops &amp; Echo Pause
                        </option>
                        <option value="Offline Surah Audio & Reciters">
                          Offline Audio &amp; Reciters
                        </option>
                        <option value="Spoken Tafsir & Word Meanings">
                          Tafsir &amp; Word Meanings
                        </option>
                        <option value="Privacy, Data Reset & Backups">
                          Privacy &amp; Data Reset
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="support-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="support-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Include your phone model, OS version, vehicle head unit (if CarPlay/Android Auto), and steps to reproduce."
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B0F14] border border-slate-200 dark:border-white/10 rounded-xl text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-500 transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                  >
                    Submit Support Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
