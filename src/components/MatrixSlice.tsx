import { useState } from 'react';
import { ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react';
import { UI_COPY } from '../data/profile';
import { PROOF_LABELS, SKILL_NODES } from '../data/skills';
import type { Locale, SkillNode } from '../types/portfolio';

interface MatrixSliceProps {
  locale: Locale;
  onJumpTo: (id: string) => void;
}

export function MatrixSlice({ locale, onJumpTo }: MatrixSliceProps) {
  const copy = UI_COPY[locale].matrix;
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(SKILL_NODES[0]);

  return (
    <section
      id="matrix"
      className="relative border-t border-[#1B2D22] bg-[#050706] bg-telemetry-grid py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="reveal-slice flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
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

        {/* Fixed-Height Proof Inspector Bar (zero layout shift when switching skills) */}
        <div className="reveal-slice slice-cut-notch-sm mb-8 flex min-h-[124px] flex-col justify-between border border-[#B8FF2C]/40 bg-[#0A100C] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B8FF2C]" />
              {selectedSkill ? (
                <>
                  <span className="font-bold text-[#B8FF2C]">{selectedSkill.name}</span>
                  <span className="text-[#7C9786]">// {copy.activeProof}:</span>
                </>
              ) : (
                <span className="text-[#7C9786]">{copy.hint}</span>
              )}
            </div>

            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="flex items-center gap-1.5 font-mono text-[11px] text-[#7C9786] transition-colors hover:text-[#B8FF2C]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{copy.clearSelection}</span>
              </button>
            )}
          </div>

          <div className="mt-4 flex min-h-[38px] flex-wrap items-center gap-2">
            {selectedSkill ? (
              selectedSkill.proofRefs.map((refId) => {
                const proof = PROOF_LABELS[refId];
                if (!proof) return null;
                return (
                  <button
                    key={refId}
                    type="button"
                    onClick={() => onJumpTo(proof.anchor.replace('#', ''))}
                    className="group flex items-center gap-2 border border-[#00FF87]/50 bg-[#050706] px-3 py-1.5 font-mono text-xs text-[#ECF5EE] transition-colors hover:bg-[#00FF87] hover:text-[#050706]"
                  >
                    <span className="text-[10px] font-bold text-[#B8FF2C] group-hover:text-[#050706]">
                      {proof.kind}
                    </span>
                    <span>{proof.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                );
              })
            ) : (
              <span className="font-mono text-xs text-[#7C9786]/70">—</span>
            )}
          </div>
        </div>

        {/* 4 Engineering Layer Columns */}
        <div className="grid gap-4 md:grid-cols-2">
          {copy.layers.map((layer, idx) => {
            const nodes = SKILL_NODES.filter((node) => node.layer === layer.id);
            return (
              <div
                key={layer.id}
                className="reveal-slice border border-[#1B2D22] bg-[#0A100C]/90 p-6"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#1B2D22] pb-3 font-mono text-xs">
                  <span className="font-bold tracking-widest text-[#ECF5EE]">
                    <span className="mr-2 text-[#B8FF2C]">0{idx + 1}</span>
                    {layer.title}
                  </span>
                  <span className="text-[10px] text-[#7C9786]">[{nodes.length}]</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {nodes.map((node) => {
                    const isSelected = selectedSkill?.id === node.id;
                    const sharesProof =
                      selectedSkill !== null &&
                      selectedSkill.id !== node.id &&
                      node.proofRefs.some((r) => selectedSkill.proofRefs.includes(r));

                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedSkill((prev) => (prev?.id === node.id ? null : node))
                        }
                        className={`slice-cut-notch-sm flex items-center gap-2 border px-3 py-2 font-mono text-xs transition-colors duration-150 ${
                          isSelected
                            ? 'border-[#B8FF2C] bg-[#B8FF2C] font-bold text-[#050706]'
                            : sharesProof
                              ? 'border-[#00FF87]/60 bg-[#00FF87]/10 text-[#ECF5EE] hover:border-[#B8FF2C]'
                              : 'border-[#1B2D22] bg-[#050706] text-[#C7D9CD] hover:border-[#B8FF2C]/70 hover:text-[#ECF5EE]'
                        }`}
                      >
                        <span>{node.name}</span>
                        <span
                          className={`text-[10px] ${
                            isSelected ? 'text-[#050706]/70' : 'text-[#00FF87]'
                          }`}
                        >
                          {node.proofRefs.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
