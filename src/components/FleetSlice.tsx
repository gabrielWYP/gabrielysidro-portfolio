import { useMemo, useState } from 'react';
import { ArrowUpRight, Cpu, GitBranch, Layers, Lock, Table2, TerminalSquare } from 'lucide-react';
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
  const [viewMode, setViewMode] = useState<'stacked' | 'table'>('stacked');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="fleet" className="relative bg-[#050706] pb-24 pt-16">
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="reveal-slice flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#00FF87]">{copy.kicker}</p>
            <h2 className="mt-3 font-[Syne] text-4xl font-extrabold tracking-tight text-[#ECF5EE] sm:text-5xl lg:text-6xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#7C9786] sm:text-base">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* SECONDARY FREEZING ROW: Locks directly beneath Primary Telemetry Ribbon */}
      <div className="sticky top-14 z-40 border-y border-[#1B2D22] bg-[#080E0A]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          {/* Domain Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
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
                  onClick={() => setActiveCategory(cat.id as 'all' | ProjectCategory)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] tracking-widest transition-all ${
                    isSelected
                      ? 'slice-cut-notch-sm bg-[#B8FF2C] font-bold text-[#050706]'
                      : 'border border-[#1B2D22] bg-[#0A100C] text-[#7C9786] hover:border-[#00FF87]/60 hover:text-[#ECF5EE]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={isSelected ? 'text-[#050706]/70' : 'text-[#00FF87]'}>
                    [{count}]
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle: Stacking Slices vs Terminal Table */}
          <div className="flex items-center border border-[#1B2D22] bg-[#0A100C] p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setViewMode('stacked')}
              className={`flex items-center gap-1.5 px-2.5 py-1 transition-colors ${
                viewMode === 'stacked'
                  ? 'bg-[#00FF87] font-bold text-[#050706]'
                  : 'text-[#7C9786] hover:text-[#ECF5EE]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{copy.viewStacked}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-2.5 py-1 transition-colors ${
                viewMode === 'table'
                  ? 'bg-[#00FF87] font-bold text-[#050706]'
                  : 'text-[#7C9786] hover:text-[#ECF5EE]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              <span>{copy.viewTable}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="mx-auto mt-10 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {viewMode === 'stacked' ? (
          /* STICKY STACKING SLICES DECK */
          <div className="relative space-y-6">
            {filteredProjects.map((project, index) => {
              const isAcid = project.highlightColor === 'acid';
              const stickyOffset = 124 + Math.min(index, 4) * 14;

              return (
                <article
                  key={project.id}
                  style={{ top: `${stickyOffset}px` }}
                  className="slice-cut-notch neon-border-hover sticky border border-[#1B2D22] bg-[#0A100C] shadow-[0_-18px_40px_-20px_rgba(0,0,0,0.92)]"
                >
                  {/* Top Accent Line */}
                  <div
                    className={`h-[2px] w-full ${
                      isAcid
                        ? 'bg-gradient-to-r from-[#B8FF2C] via-[#00FF87]/60 to-transparent'
                        : 'bg-gradient-to-r from-[#00FF87] via-[#B8FF2C]/50 to-transparent'
                    }`}
                  />

                  <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
                    {/* Left Column: Identity + Description */}
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                          <span
                            className={`px-2 py-0.5 font-bold text-[#050706] ${
                              isAcid ? 'bg-[#B8FF2C]' : 'bg-[#00FF87]'
                            }`}
                          >
                            {project.code}
                          </span>
                          <span className="flex items-center gap-1.5 border border-[#1B2D22] bg-[#050706] px-2 py-0.5 text-[#00FF87]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00FF87]" />
                            {project.status}
                          </span>
                          {project.badge && (
                            <span className="text-[#C7D9CD]">{project.badge[locale]}</span>
                          )}
                        </div>

                        <h3 className="mt-4 font-[Syne] text-2xl font-extrabold tracking-tight text-[#ECF5EE] sm:text-3xl lg:text-4xl">
                          {project.name}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C7D9CD] sm:text-base">
                          {project.tagline[locale]}
                        </p>
                      </div>

                      {/* Stack Chips */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#1B2D22] bg-[#050706] px-2.5 py-1 font-mono text-[11px] text-[#7C9786]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Metrics Grid + Actions */}
                    <div className="flex flex-col justify-between gap-5 border-t border-[#1B2D22] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <div className="grid grid-cols-2 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.value}
                            className="border border-[#1B2D22] bg-[#050706]/85 p-3"
                          >
                            <div
                              className={`font-[Syne] text-lg font-extrabold sm:text-xl ${
                                isAcid ? 'text-[#B8FF2C]' : 'text-[#00FF87]'
                              }`}
                            >
                              {m.value}
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] tracking-wider text-[#7C9786]">
                              {m.label[locale]}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Pipeline Preview + Buttons */}
                      <div className="space-y-3">
                        {project.liveHost && (
                          <div className="flex items-center gap-2 font-mono text-[11px] text-[#7C9786]">
                            <Cpu className="h-3.5 w-3.5 text-[#00FF87]" />
                            <span className="truncate text-[#ECF5EE]">{project.liveHost}</span>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="slice-cut-notch-sm flex flex-1 items-center justify-center gap-2 bg-[#ECF5EE] px-4 py-3 font-mono text-[11px] font-bold tracking-widest text-[#050706] transition-colors hover:bg-[#B8FF2C]"
                          >
                            <TerminalSquare className="h-3.5 w-3.5" />
                            <span>{copy.inspect}</span>
                          </button>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-center gap-1.5 border border-[#B8FF2C]/60 bg-[#B8FF2C]/10 px-4 py-3 font-mono text-[11px] font-bold tracking-widest text-[#B8FF2C] transition-colors hover:bg-[#B8FF2C] hover:text-[#050706]"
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
                              className="flex items-center justify-center gap-1.5 border border-[#1B2D22] bg-[#050706] px-3.5 py-3 font-mono text-[11px] font-semibold tracking-widest text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
                            >
                              <GitBranch className="h-3.5 w-3.5" />
                              <span>{copy.repo}</span>
                            </a>
                          ) : project.repoPrivate ? (
                            <span className="flex items-center justify-center gap-1.5 border border-[#1B2D22] bg-[#050706]/60 px-3 py-3 font-mono text-[10px] tracking-widest text-[#7C9786]">
                              <Lock className="h-3 w-3" />
                              <span>{copy.privateRepo}</span>
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* COMPACT TERMINAL TABLE WITH FROZEN HEADERS */
          <div className="overflow-x-auto border border-[#1B2D22] bg-[#0A100C]">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead className="border-b border-[#1B2D22] bg-[#050706] text-[11px] tracking-widest text-[#7C9786]">
                <tr>
                  <th className="px-4 py-3.5">{copy.tableHeaders.code}</th>
                  <th className="px-4 py-3.5">{copy.tableHeaders.system}</th>
                  <th className="px-4 py-3.5">{copy.tableHeaders.domain}</th>
                  <th className="px-4 py-3.5">{copy.tableHeaders.metric}</th>
                  <th className="px-4 py-3.5 text-right">{copy.tableHeaders.endpoint}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2D22]">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="group transition-colors hover:bg-[#101A14]"
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-bold text-[#B8FF2C]">
                      {project.code}
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-[Syne] text-sm font-bold text-[#ECF5EE]">
                        {project.name}
                      </div>
                      <div className="mt-0.5 max-w-md font-sans text-xs text-[#7C9786]">
                        {project.tagline[locale]}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 border border-[#1B2D22] bg-[#050706] px-2 py-0.5 text-[10px] text-[#00FF87]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00FF87]" />
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-bold text-[#ECF5EE]">
                      {project.metrics[0]?.value}
                      <div className="text-[10px] font-normal text-[#7C9786]">
                        {project.metrics[0]?.label[locale]}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="border border-[#1B2D22] px-3 py-1.5 text-[11px] text-[#ECF5EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                        >
                          {copy.inspect}
                        </button>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 border border-[#1B2D22] bg-[#050706] px-2.5 py-1.5 text-[11px] text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
                          >
                            <GitBranch className="h-3 w-3" />
                            <span>{copy.repo}</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 bg-[#B8FF2C] px-3 py-1.5 text-[11px] font-bold text-[#050706]"
                          >
                            <span>LIVE</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
