import { Check, Copy, Download } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/profile';
import type { Locale, SectionId } from '../types/portfolio';

interface TelemetryRibbonProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  activeSlice: SectionId;
  scrollProgress: number;
  emailCopied: boolean;
  onCopyEmail: () => void;
  onJumpTo: (id: SectionId) => void;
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
      aria-label="Primary navigation"
      className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:h-16">
        <button
          type="button"
          onClick={() => onJumpTo('overview')}
          className="flex shrink-0 items-center gap-2.5 text-left text-sm font-medium tracking-tight text-ink-light transition-colors hover:text-signal"
        >
          <img
            src="/favicon.svg"
            alt="Gabriel Ysidro emblem"
            className="h-6 w-6 shrink-0"
          />
          <span>{PROFILE.displayName}</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {copy.slices.map((slice) => {
            const isActive = activeSlice === slice.id;
            return (
              <button
                key={slice.id}
                type="button"
                onClick={() => onJumpTo(slice.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-obsidian-elevated text-ink-light'
                    : 'text-muted-light hover:bg-obsidian-surface hover:text-ink-light'
                }`}
              >
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                <span>{slice.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-lg border border-obsidian-border bg-obsidian-surface p-0.5 text-xs font-medium"
          >
            {(['en', 'es'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onToggleLocale(lang)}
                aria-pressed={locale === lang}
                className={`rounded-md px-2 py-1 uppercase transition-colors ${
                  locale === lang
                    ? 'bg-obsidian-elevated text-ink-light'
                    : 'text-muted-light hover:text-ink-light'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="flex items-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian-surface px-2.5 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-signal/60 hover:text-signal sm:px-3"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{copy.ribbon.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            title={PROFILE.email}
            className="hidden items-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian-surface px-3 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-signal/60 hover:text-signal md:flex"
          >
            {emailCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-live" />
                <span className="text-emerald-live">{copy.ribbon.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-muted-light" />
                <span>{copy.ribbon.copyEmail}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile section navigation"
        className="border-t border-obsidian-border/70 px-4 py-1.5 md:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1">
          {copy.slices.map((slice) => {
            const isActive = activeSlice === slice.id;
            return (
              <button
                key={slice.id}
                type="button"
                onClick={() => onJumpTo(slice.id)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'bg-obsidian-elevated text-ink-light'
                    : 'text-muted-light hover:text-ink-light'
                }`}
              >
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                <span>{slice.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="h-[1.5px] w-full bg-obsidian-surface">
        <div
          className="h-full bg-signal transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>
    </header>
  );
}
