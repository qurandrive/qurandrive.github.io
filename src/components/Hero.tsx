import { useState } from 'react';
import { ArrowUpRight, LifeBuoy, Sun, Moon } from 'lucide-react';
import {
  APP_METRICS,
  APP_WEB_URL,
  HIFZ_MODE_PREVIEWS,
  HifzModePreview,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Hero({ themeMode, onToggleTheme }: HeroProps) {
  const [selectedModeId, setSelectedModeId] =
    useState<HifzModePreview['id']>('verse-loop');

  const activeMode =
    HIFZ_MODE_PREVIEWS.find((m) => m.id === selectedModeId) ?? HIFZ_MODE_PREVIEWS[0];

  const scrollToSupport = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.replaceState(null, '', '#support');
    document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-slate-200 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Editorial Proposition + Theme Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Tilawah</span>
              <span aria-hidden="true">·</span>
              <span>Hifz</span>
              <span aria-hidden="true">·</span>
              <span>Tadabbur</span>
              <span aria-hidden="true">·</span>
              <span>iOS, Android &amp; Web</span>
            </div>

            <h1
              className="font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Memorize the Qur&apos;an hands-free on every drive.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              QuranDrive pairs verse-by-verse audio loops and timed Echo Pauses with
              native Apple CarPlay, Android Auto, steering-wheel controls, offline
              Surah downloads, and spoken Tafsir—with zero accounts and zero ads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={APP_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <span>Launch Web Player</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#support"
              onClick={scrollToSupport}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white dark:bg-[#131922] border border-slate-200 dark:border-white/10 hover:border-emerald-500/50 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <LifeBuoy className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Help &amp; Support</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A222D] transition-colors cursor-pointer shrink-0"
            >
              {themeMode === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Panoramic Cockpit Visual + Interactive Hifz Mode Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 min-h-[280px] sm:min-h-[380px]">
            <ResilientImage
              src="./src/assets/images/qurandrive_morning_commute_1797511875968.jpg"
              alt="Morning coastal drive inside an electric vehicle cabin with a calm emerald audio display"
              fallbackTitle="QuranDrive Hands-Free Commute"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none"
            />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-white">
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-xl sm:text-2xl text-emerald-300 leading-relaxed"
              >
                {activeMode.arabicAyah}
              </p>
              <span className="text-xs font-medium text-slate-200 whitespace-nowrap">
                {activeMode.ayahRef}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-3">
                Interactive Session Modes
              </p>

              <div
                role="tablist"
                aria-label="QuranDrive playback modes"
                className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0B0F14] border border-slate-200/80 dark:border-white/10 mb-6"
              >
                {HIFZ_MODE_PREVIEWS.map((mode) => {
                  const active = mode.id === selectedModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedModeId(mode.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors text-left truncate cursor-pointer min-h-[38px] ${
                        active
                          ? 'bg-white dark:bg-[#1A222D] text-slate-950 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2">
                {activeMode.label}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeMode.summary}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeMode.specLabel}
                </p>
                <p className="font-mono text-sm font-medium text-slate-950 dark:text-white tabular-nums mt-0.5">
                  {activeMode.specValue}
                </p>
              </div>
              <a
                href={APP_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Try in Player →
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Tabular Metrics Strip */}
        <div
          aria-label="App coverage"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 dark:border-white/10 pt-8"
        >
          {APP_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white font-mono tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
