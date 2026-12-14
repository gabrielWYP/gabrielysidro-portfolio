import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/profile';
import type { Locale, SectionId } from '../types/portfolio';
import { SignalCanvas } from './SignalCanvas';

interface HeroSliceProps {
  locale: Locale;
  onJumpTo: (id: SectionId) => void;
}

export function HeroSlice({ locale, onJumpTo }: HeroSliceProps) {
  const copy = UI_COPY[locale].hero;

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-obsidian bg-subtle-grid"
    >
      <SignalCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <div className="hero-stagger flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-surface/90 px-3.5 py-1.5 text-xs text-ink-light">
            <span className="h-2 w-2 rounded-full bg-emerald-live" />
            <span>{copy.availability}</span>
          </span>
          <span className="font-mono text-xs text-muted-light">{PROFILE.location}</span>
        </div>

        <div className="mt-8 max-w-4xl">
          <h1 className="hero-stagger text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-ink-light sm:text-6xl lg:text-[4.25rem]">
            {PROFILE.displayName}
          </h1>
          <p className="hero-stagger mt-3 text-xl font-normal tracking-[-0.015em] text-muted-light sm:text-2xl">
            {PROFILE.role[locale]}
          </p>

          <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-ink-light/85 sm:text-lg">
            {PROFILE.heroStatement[locale]}
          </p>
          <p className="hero-stagger mt-3 font-mono text-xs leading-relaxed text-muted-light">
            {PROFILE.heroSubnote[locale]}
          </p>
        </div>

        <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-medium text-obsidian transition-all hover:brightness-95"
          >
            <Download className="h-4 w-4" />
            <span>{copy.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => onJumpTo('projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-obsidian-border bg-obsidian-surface px-5 py-3 text-sm font-medium text-ink-light transition-colors hover:border-signal/60"
          >
            <span>{copy.exploreProjects}</span>
            <ArrowDownRight className="h-4 w-4 text-muted-light" />
          </button>

          <div className="flex items-center gap-2 sm:ml-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-3.5 py-3 text-xs font-medium text-muted-light transition-colors hover:border-obsidian-border hover:text-ink-light"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-3.5 py-3 text-xs font-medium text-muted-light transition-colors hover:border-obsidian-border hover:text-ink-light"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="hero-stagger mt-14 grid grid-cols-2 gap-3.5 border-t border-obsidian-border pt-10 lg:grid-cols-4">
          {PROFILE.impactStats.map((stat) => (
            <div
              key={stat.value}
              className="rounded-xl border border-obsidian-border bg-obsidian-surface/90 p-5"
            >
              <div className="font-mono text-3xl font-semibold tracking-tight text-signal tabular-nums sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-ink-light">
                {stat.label[locale]}
              </div>
              <div className="mt-0.5 text-xs text-muted-light">
                {stat.context[locale]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
