import { useEffect, useRef } from 'react';
import { ArrowUpRight, GitBranch, Lock, X } from 'lucide-react';
import { UI_COPY } from '../data/profile';
import type { Locale, ProjectItem } from '../types/portfolio';

interface BlueprintDrawerProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

export function BlueprintDrawer({ project, locale, onClose }: BlueprintDrawerProps) {
  const copy = UI_COPY[locale].fleet.drawer;
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    if (panelRef.current) {
      panelRef.current.scrollTop = 0;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isLive = project.status === 'LIVE';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-title"
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex justify-end overscroll-none bg-obsidian/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto overscroll-contain rounded-l-2xl border-l border-obsidian-border bg-[#0D110F] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-obsidian-border pb-4">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="text-muted-light">{project.code}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                isLive
                  ? 'border-emerald-live/30 bg-emerald-live/10 text-emerald-live'
                  : 'border-obsidian-border bg-obsidian-surface text-muted-light'
              }`}
            >
              {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-live" />}
              {project.status}
            </span>
            <span className="text-muted-light">· {project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian-surface px-3 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-signal/50 hover:text-signal"
          >
            <span>{copy.close}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6">
          {project.badge && (
            <div className="mb-2.5 inline-block rounded-md border border-obsidian-border bg-obsidian-surface px-2.5 py-1 font-mono text-[11px] text-muted-light">
              {project.badge[locale]}
            </div>
          )}
          <h3
            id="blueprint-title"
            className="text-2xl font-semibold tracking-[-0.025em] text-ink-light sm:text-3xl"
          >
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-light/85 sm:text-base">
            {project.summary[locale]}
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-obsidian-border bg-obsidian-surface p-4">
          <div className="font-mono text-[11px] font-medium tracking-wider text-signal uppercase">
            {copy.problem}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-light">
            {project.problem[locale]}
          </p>
        </div>

        <div className="mt-6">
          <div className="mb-3 font-mono text-[11px] font-medium tracking-wider text-muted-light uppercase">
            {copy.pipeline}
          </div>
          <ol className="space-y-2.5">
            {project.architecture.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-obsidian-border bg-obsidian-surface px-4 py-3 text-xs leading-relaxed text-ink-light/90"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-signal/40 bg-signal/10 font-mono text-[10px] font-semibold text-signal">
                  {i + 1}
                </span>
                <span className="font-mono">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6">
          <div className="mb-3 font-mono text-[11px] font-medium tracking-wider text-muted-light uppercase">
            {copy.metrics}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {project.metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-xl border border-obsidian-border bg-obsidian-surface p-3.5"
              >
                <div className="font-mono text-lg font-semibold text-signal tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs text-muted-light">
                  {metric.label[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2.5 font-mono text-[11px] font-medium tracking-wider text-muted-light uppercase">
            {copy.stack}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-obsidian-border bg-obsidian-surface px-2.5 py-1 font-mono text-xs text-muted-light"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-obsidian-border pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-signal px-5 py-3 text-xs font-medium text-obsidian transition-all hover:brightness-95"
            >
              <span>{copy.openLive}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-obsidian-border bg-obsidian-surface px-5 py-3 text-xs font-medium text-ink-light transition-colors hover:border-signal/60 hover:text-signal"
            >
              <GitBranch className="h-4 w-4" />
              <span>{copy.openRepo}</span>
            </a>
          ) : project.repoPrivate ? (
            <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-5 py-3 text-xs text-muted-light">
              <Lock className="h-3.5 w-3.5" />
              <span>{UI_COPY[locale].fleet.privateRepo}</span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
