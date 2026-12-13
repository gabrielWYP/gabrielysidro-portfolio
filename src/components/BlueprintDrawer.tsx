import { useEffect, useRef } from 'react';
import { ArrowUpRight, GitBranch, Layers, Lock, X } from 'lucide-react';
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-title"
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex justify-end overscroll-none bg-[#050706]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto overscroll-contain border-l border-[#B8FF2C]/40 bg-[#080D0A] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Bar */}
        <div className="flex items-center justify-between border-b border-[#1B2D22] pb-4">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="bg-[#B8FF2C] px-2 py-0.5 font-bold text-[#050706]">
              {project.code}
            </span>
            <span className="text-[#00FF87]">{project.status}</span>
            <span className="text-[#7C9786]">// {project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 border border-[#1B2D22] px-3 py-1.5 font-mono text-[11px] text-[#ECF5EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
          >
            <span>{copy.close}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Title & Summary */}
        <div className="mt-6">
          {project.badge && (
            <div className="mb-2 inline-block border border-[#00FF87]/40 bg-[#00FF87]/10 px-2.5 py-1 font-mono text-[11px] text-[#00FF87]">
              {project.badge[locale]}
            </div>
          )}
          <h3
            id="blueprint-title"
            className="font-[Syne] text-3xl font-extrabold tracking-tight text-[#ECF5EE] sm:text-4xl"
          >
            {project.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#C7D9CD]">
            {project.summary[locale]}
          </p>
        </div>

        {/* Problem Statement */}
        <div className="mt-6 border border-[#1B2D22] bg-[#0D1510] p-4">
          <div className="font-mono text-[11px] font-semibold tracking-widest text-[#B8FF2C]">
            {copy.problem}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#C7D9CD]">
            {project.problem[locale]}
          </p>
        </div>

        {/* Architecture Flow Diagram */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-[#00FF87]">
            <Layers className="h-3.5 w-3.5" />
            <span>{copy.pipeline}</span>
          </div>
          <ol className="relative space-y-2.5 border-l border-[#1B2D22] pl-5">
            {project.architecture.map((step, i) => (
              <li
                key={step}
                className="relative border border-[#1B2D22] bg-[#0A100C] px-4 py-3 font-mono text-xs text-[#ECF5EE]"
              >
                <span className="absolute top-1/2 -left-[25px] flex h-4 w-4 -translate-y-1/2 items-center justify-center bg-[#B8FF2C] text-[10px] font-bold text-[#050706]">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Metrics */}
        <div className="mt-6">
          <div className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-[#7C9786]">
            {copy.metrics}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {project.metrics.map((metric) => (
              <div key={metric.value} className="border border-[#1B2D22] bg-[#0A100C] p-3">
                <div className="font-[Syne] text-xl font-extrabold text-[#B8FF2C]">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#7C9786]">
                  {metric.label[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="mt-6">
          <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-widest text-[#7C9786]">
            {copy.stack}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#1B2D22] bg-[#101A14] px-2.5 py-1 font-mono text-xs text-[#ECF5EE]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#1B2D22] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="slice-cut-notch-sm flex flex-1 items-center justify-center gap-2 bg-[#B8FF2C] px-5 py-3 font-mono text-xs font-bold tracking-widest text-[#050706] transition-opacity hover:opacity-90"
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
              className="flex flex-1 items-center justify-center gap-2 border border-[#1B2D22] bg-[#0A100C] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
            >
              <GitBranch className="h-4 w-4" />
              <span>{copy.openRepo}</span>
            </a>
          ) : project.repoPrivate ? (
            <span className="flex flex-1 items-center justify-center gap-2 border border-[#1B2D22] bg-[#0A100C]/60 px-5 py-3 font-mono text-xs tracking-widest text-[#7C9786]">
              <Lock className="h-3.5 w-3.5" />
              <span>{UI_COPY[locale].fleet.privateRepo}</span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
