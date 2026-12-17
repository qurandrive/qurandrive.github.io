import { COMMUTE_STEPS, FEATURED_RECITERS } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function Capabilities() {
  return (
    <>
      {/* Section 1: Commute Hifz Workflow + Whole-Quran Reciter Roster */}
      <section
        id="how-it-works"
        className="py-16 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E131B]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
              Designed for Daily Commutes
            </p>
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-3"
              style={{ textWrap: 'balance' }}
            >
              Structured repetition for lasting memorization.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Built around proven Hifz methodology—listening, echoing, linking ayahs,
              and reflecting on meaning—tailored for hands-free focus on the road.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 4 Editorial Numbered Steps */}
            <div className="lg:col-span-6 divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
              {COMMUTE_STEPS.map((step) => (
                <div key={step.index} className="py-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                      {step.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{step.kicker}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right: Featured Whole-Quran Reciter Roster */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131922] p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    Whole-Quran Reciter Library
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    11 reciters available · Featured Hifz &amp; Murattal voices
                  </p>
                </div>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                  128–192 kbps
                </span>
              </div>

              <div className="divide-y divide-slate-200/80 dark:divide-white/10">
                {FEATURED_RECITERS.map((reciter) => (
                  <div
                    key={reciter.id}
                    className="py-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                        <span>{reciter.name}</span>
                        {reciter.recommended && (
                          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            · Hifz Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {reciter.note}
                      </p>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 pt-0.5">
                        <span>{reciter.style}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{reciter.bitrate}</span>
                      </div>
                    </div>

                    <span
                      lang="ar"
                      dir="rtl"
                      className="font-arabic text-base sm:text-lg text-slate-700 dark:text-slate-200 shrink-0"
                    >
                      {reciter.arabicName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Car & Mobile Hardware Showcase */}
      <section
        id="platforms"
        className="py-16 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F14]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 min-h-[280px]">
              <ResilientImage
                src="./src/assets/images/qurandrive_carplay_controls_1797511875262.jpg"
                alt="Steering wheel multimedia controls in front of an obsidian car head-unit display showing green audio waveforms"
                fallbackTitle="CarPlay & Steering Controls"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
              <div>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                  Car &amp; Mobile Integration
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Native Apple CarPlay, Android Auto, and steering-wheel mapping.
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Keep your attention on the road. QuranDrive connects to your vehicle&apos;s
                  infotainment system via CarPlay, Android Auto, or Bluetooth AVRCP so
                  physical steering-wheel buttons advance ayahs, trigger repeats, or mark
                  verses memorized.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] p-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Apple &amp; Google Head Units
                  </p>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    CarPlay &amp; Android Auto Ready
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Quick Hifz presets, Surah browser, and reciter switching from the car screen.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131922] p-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Tadabbur in Motion
                  </p>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    Spoken Tafsir Narration
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Listen to concise verse commentary through your cabin speakers in English or Arabic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
