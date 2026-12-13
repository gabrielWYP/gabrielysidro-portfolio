import { ArrowDownRight, ArrowUpRight, Download, Terminal } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/profile';
import type { Locale } from '../types/portfolio';
import { SignalCanvas } from './SignalCanvas';

interface HeroSliceProps {
  locale: Locale;
  onJumpTo: (id: string) => void;
}

export function HeroSlice({ locale, onJumpTo }: HeroSliceProps) {
  const copy = UI_COPY[locale].hero;

  return (
    <section
      id="signal"
      className="relative flex min-h-[calc(100svh-56px)] flex-col justify-between overflow-hidden bg-[#050706] bg-telemetry-grid"
    >
      <SignalCanvas />
      <div className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Top micro telemetry header (NOT a boring navbar) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-6 font-mono text-[11px] tracking-widest text-[#7C9786] sm:px-6 lg:px-10">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 bg-[#00FF87] shadow-[0_0_12px_#00FF87]" />
          <span className="text-[#ECF5EE]">{copy.statusOnline}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{PROFILE.location}</span>
          <span className="hidden text-[#B8FF2C] sm:inline">{copy.telemetryTag}</span>
        </div>
      </div>

      {/* Main Brutalist Display Core */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="hero-stagger mb-5 inline-flex items-center gap-2 border border-[#1B2D22] bg-[#0A100C]/90 px-3.5 py-1.5 font-mono text-xs tracking-widest text-[#B8FF2C]">
          <Terminal className="h-3.5 w-3.5" />
          <span>{PROFILE.role[locale]}</span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="hero-stagger font-[Syne] text-[clamp(3.2rem,9.5vw,8.4rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-[#ECF5EE]">
              <span className="block">{PROFILE.displayFirst}</span>
              <span className="flex flex-wrap items-baseline gap-x-4">
                <span className="text-[#B8FF2C] acid-glow">{PROFILE.displayLast}</span>
                <span className="font-mono text-[clamp(0.9rem,1.6vw,1.35rem)] font-medium tracking-[0.18em] text-[#00FF87]">
                  // {PROFILE.handle.toUpperCase()}
                </span>
              </span>
            </h1>

            <p className="hero-stagger mt-7 max-w-2xl text-lg leading-relaxed text-[#C7D9CD] sm:text-xl">
              {PROFILE.heroStatement[locale]}
            </p>
            <p className="hero-stagger mt-3 font-mono text-xs tracking-wide text-[#7C9786]">
              {PROFILE.heroSubnote[locale]}
            </p>
          </div>

          {/* Right Action Column */}
          <div className="hero-stagger flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <button
              type="button"
              onClick={() => onJumpTo('fleet')}
              className="slice-cut-notch group flex w-full items-center justify-between gap-4 bg-[#B8FF2C] px-6 py-4 font-mono text-xs font-bold tracking-widest text-[#050706] transition-transform hover:-translate-y-0.5 sm:w-auto sm:min-w-[270px]"
            >
              <span>{copy.exploreFleet}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </button>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFilename}
              className="slice-cut-notch-sm group flex w-full items-center justify-between gap-4 border border-[#00FF87]/70 bg-[#00FF87]/10 px-6 py-3.5 font-mono text-xs font-bold tracking-widest text-[#00FF87] transition-colors hover:bg-[#00FF87] hover:text-[#050706] sm:w-auto sm:min-w-[270px]"
            >
              <span>{copy.downloadCv}</span>
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <div className="flex w-full gap-2 sm:w-auto sm:min-w-[270px]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 border border-[#1B2D22] bg-[#0A100C]/90 px-4 py-3 font-mono text-xs tracking-wider text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 border border-[#1B2D22] bg-[#0A100C]/90 px-4 py-3 font-mono text-xs tracking-wider text-[#ECF5EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Quantified CV Telemetry Strip */}
        <div className="hero-stagger mt-12 grid grid-cols-2 gap-3 border-t border-[#1B2D22] pt-7 md:grid-cols-4">
          {PROFILE.impactStats.map((stat) => (
            <div
              key={stat.value}
              className="slice-cut-notch-sm border border-[#1B2D22] bg-[#0A100C]/80 p-4 backdrop-blur-sm transition-colors hover:border-[#B8FF2C]/60"
            >
              <div className="font-[Syne] text-3xl font-extrabold tracking-tight text-[#B8FF2C] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-xs font-semibold tracking-wider text-[#ECF5EE]">
                {stat.label[locale]}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#7C9786]">
                {stat.context[locale]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Ticker Strip right above the Freezing Row */}
      <div className="relative z-10 overflow-hidden border-t border-[#1B2D22] bg-[#0A100C]/90 py-2.5">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-[#7C9786]">
          {[...PROFILE.marqueeItems, ...PROFILE.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className={idx % 2 === 0 ? 'text-[#ECF5EE]' : 'text-[#00FF87]'}>{item}</span>
              <span className="text-[#B8FF2C]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
