import { useMemo, useState } from 'react';
import { ArrowUpRight, GitBranch, LayoutGrid, Lock, Table2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/profile';
import type { Locale, ProjectCategory, ProjectItem } from '../types/portfolio';

interface FleetSliceProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

export function FleetSlice({ locale, onSelectProject }: FleetSliceProps) {
  const copy = UI_COPY[locale].fleet;
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const hasFeaturedFirst = filteredProjects.length % 2 === 1;

  return (
    <section id="projects" className="scroll-mt-16 bg-[#0B0E0D] py-20 text-ink-light sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal-slice max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-signal uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink-light sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-light sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-border pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {copy.categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-signal text-obsidian'
                      : 'border border-obsidian-border bg-obsidian-surface text-muted-light hover:border-signal/40 hover:text-ink-light'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-obsidian/70' : 'text-muted-light/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex items-center rounded-lg border border-obsidian-border bg-obsidian-surface p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-pressed={viewMode === 'cards'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                viewMode === 'cards'
                  ? 'bg-obsidian-elevated text-ink-light'
                  : 'text-muted-light hover:text-ink-light'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{copy.viewStacked}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                viewMode === 'table'
                  ? 'bg-obsidian-elevated text-ink-light'
                  : 'text-muted-light hover:text-ink-light'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              <span>{copy.viewTable}</span>
            </button>
          </div>
        </div>

        <div className="mt-8">
          {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredProjects.map((project, index) => {
                const isFeatured = hasFeaturedFirst && index === 0;
                const isLive = project.status === 'LIVE';

                return (
                  <article
                    key={project.id}
                    className={`flex flex-col justify-between rounded-2xl border border-obsidian-border bg-obsidian-surface p-6 transition-colors hover:border-signal/40 sm:p-7 ${
                      isFeatured ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div className={isFeatured ? 'grid gap-6 lg:grid-cols-12 lg:items-start' : ''}>
                      <div className={isFeatured ? 'lg:col-span-7' : ''}>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="text-muted-light">{project.code}</span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                              isLive
                                ? 'border-emerald-live/30 bg-emerald-live/10 text-emerald-live'
                                : 'border-obsidian-border bg-obsidian text-muted-light'
                            }`}
                          >
                            {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-live" />}
                            {project.status}
                          </span>
                          {project.badge && (
                            <span className="font-sans text-xs text-muted-light">
                              {project.badge[locale]}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3.5 text-xl font-semibold tracking-[-0.02em] text-ink-light sm:text-2xl">
                          {project.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-light">
                          {project.tagline[locale]}
                        </p>
                      </div>

                      <div
                        className={
                          isFeatured
                            ? 'lg:col-span-5'
                            : 'mt-5'
                        }
                      >
                        <div
                          className={`grid grid-cols-2 gap-2.5 ${
                            isFeatured ? 'sm:grid-cols-4 lg:grid-cols-2' : ''
                          }`}
                        >
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.value}
                              className="rounded-xl border border-obsidian-border/80 bg-obsidian/70 p-3"
                            >
                              <div className="font-mono text-base font-semibold text-signal tabular-nums">
                                {metric.value}
                              </div>
                              <div className="mt-0.5 text-[11px] text-muted-light">
                                {metric.label[locale]}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-5 border-t border-obsidian-border/80 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-obsidian-border bg-obsidian px-2.5 py-1 font-mono text-[11px] text-muted-light"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center justify-center rounded-lg bg-ink-light px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:bg-signal"
                        >
                          {copy.inspect}
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-signal/40 bg-signal/10 px-3.5 py-2 text-xs font-medium text-signal transition-colors hover:bg-signal hover:text-obsidian"
                          >
                            <span>{copy.liveNode}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian px-3.5 py-2 text-xs font-medium text-ink-light transition-colors hover:border-signal/50 hover:text-signal"
                          >
                            <GitBranch className="h-3.5 w-3.5" />
                            <span>{copy.repo}</span>
                          </a>
                        ) : project.repoPrivate ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian/50 px-3 py-2 text-xs text-muted-light">
                            <Lock className="h-3 w-3" />
                            <span>{copy.privateRepo}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-obsidian-border bg-obsidian-surface">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-obsidian-border bg-obsidian/70 font-mono text-[11px] text-muted-light uppercase">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">{copy.tableHeaders.code}</th>
                    <th className="px-5 py-3.5 font-medium">{copy.tableHeaders.system}</th>
                    <th className="px-5 py-3.5 font-medium">{copy.tableHeaders.domain}</th>
                    <th className="px-5 py-3.5 font-medium">{copy.tableHeaders.metric}</th>
                    <th className="px-5 py-3.5 text-right font-medium">{copy.tableHeaders.endpoint}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian-border">
                  {filteredProjects.map((project) => {
                    const isLive = project.status === 'LIVE';
                    return (
                      <tr
                        key={project.id}
                        className="transition-colors hover:bg-obsidian-elevated/60"
                      >
                        <td className="px-5 py-4 font-mono text-xs whitespace-nowrap text-muted-light">
                          {project.code}
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-medium text-ink-light">{project.name}</div>
                          <div className="mt-0.5 max-w-md text-xs text-muted-light">
                            {project.tagline[locale]}
                          </div>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                              isLive
                                ? 'border-emerald-live/30 bg-emerald-live/10 text-emerald-live'
                                : 'border-obsidian-border bg-obsidian text-muted-light'
                            }`}
                          >
                            {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-live" />}
                            {project.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold text-signal tabular-nums">
                            {project.metrics[0]?.value}
                          </div>
                          <div className="text-[11px] text-muted-light">
                            {project.metrics[0]?.label[locale]}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="rounded-lg border border-obsidian-border bg-obsidian px-3 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-signal/50 hover:text-signal"
                            >
                              {copy.inspect}
                            </button>
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-obsidian-border bg-obsidian px-2.5 py-1.5 text-xs text-muted-light transition-colors hover:text-ink-light"
                              >
                                <GitBranch className="h-3.5 w-3.5" />
                                <span>{copy.repo}</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-signal px-3 py-1.5 text-xs font-medium text-obsidian transition-all hover:brightness-95"
                              >
                                <span>{copy.liveNode}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
