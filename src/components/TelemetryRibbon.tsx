import { Check, Copy, Download, Radio } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/profile';
import type { Locale } from '../types/portfolio';

interface TelemetryRibbonProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  activeSlice: string;
  scrollProgress: number;
  emailCopied: boolean;
  onCopyEmail: () => void;
  onJumpTo: (id: string) => void;
}

export function TelemetryRibbon({
  locale,
  onToggleLocale,
  activeSlice,
  scrollProgress,
  emailCopied,
  onCopyEmail,
  onJumpTo,
}: TelemetryRibbonProps) {
  const copy = UI_COPY[locale];

  return (
    <header
      aria-label="Primary telemetry navigation"
      className="sticky top-0 z-50 h-14 border-y border-[#1B2D22] bg-[#050706]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        {/* Left: Node Identity */}
        <button
          type="button"
          onClick={() => onJumpTo('signal')}
          className="group flex items-center gap-2.5 text-left font-mono text-xs tracking-wider text-[#ECF5EE] transition-colors hover:text-[#B8FF2C]"
        >
          <img
            src="/favicon.svg"
            alt="GY emblem"
            className="h-6 w-6 shrink-0"
          />
          <span className="font-semibold">GABRIEL.YSIDRO</span>
          <span className="hidden text-[#7C9786] xl:inline">
            // {copy.ribbon.fleetTag}
          </span>
        </button>

        {/* Center: Live Slice Switcher */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {copy.slices.map((slice) => {
            const isActive = activeSlice === slice.id;
            return (
              <button
                key={slice.id}
                type="button"
                onClick={() => onJumpTo(slice.id)}
                className={`flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] tracking-widest transition-all ${
                  isActive
                    ? 'slice-cut-notch-sm bg-[#B8FF2C] font-bold text-[#050706]'
                    : 'text-[#7C9786] hover:bg-[#101A14] hover:text-[#ECF5EE]'
                }`}
              >
                <span className={isActive ? 'text-[#050706]/70' : 'text-[#00FF87]/70'}>
                  {slice.code}
                </span>
                <span>{slice.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Locale Switch + Quick Email Copy */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center border border-[#1B2D22] bg-[#0A100C] p-0.5 font-mono text-[11px]"
          >
            {(['en', 'es'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onToggleLocale(lang)}
                aria-pressed={locale === lang}
                className={`px-2 py-1 uppercase transition-colors ${
                  locale === lang
                    ? 'bg-[#B8FF2C] font-bold text-[#050706]'
                    : 'text-[#7C9786] hover:text-[#ECF5EE]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="hidden items-center gap-1.5 border border-[#00FF87]/60 bg-[#00FF87]/10 px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#00FF87] transition-colors hover:bg-[#00FF87] hover:text-[#050706] sm:flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{copy.ribbon.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            title={PROFILE.email}
            className="hidden items-center gap-1.5 border border-[#1B2D22] bg-[#0A100C] px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#ECF5EE] transition-all hover:border-[#B8FF2C] hover:text-[#B8FF2C] sm:flex"
          >
            {emailCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00FF87]" />
                <span className="text-[#00FF87]">{copy.ribbon.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#B8FF2C]" />
                <span>{copy.ribbon.copyEmail}</span>
              </>
            )}
          </button>

          <span className="hidden items-center gap-1 font-mono text-[11px] text-[#00FF87] lg:flex">
            <Radio className="h-3.5 w-3.5" />
            {Math.round(scrollProgress * 100).toString().padStart(2, '0')}%
          </span>
        </div>
      </div>

      {/* Acid Neon Scroll Progress Rail */}
      <div className="h-[2px] w-full bg-[#0A100C]">
        <div
          className="h-full bg-gradient-to-r from-[#00FF87] via-[#B8FF2C] to-[#39FF14] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>
    </header>
  );
}
