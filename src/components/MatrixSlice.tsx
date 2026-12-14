import { useMemo, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, GraduationCap, RotateCcw, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/experience';
import { UI_COPY } from '../data/profile';
import { PROOF_LABELS, SKILL_NODES } from '../data/skills';
import type { CertificationItem, Locale, SectionId, SkillNode } from '../types/portfolio';

interface MatrixSliceProps {
  locale: Locale;
  onJumpTo: (id: SectionId) => void;
}

export function MatrixSlice({ locale, onJumpTo }: MatrixSliceProps) {
  const copy = UI_COPY[locale].matrix;
  const [certFilter, setCertFilter] = useState<'ALL' | CertificationItem['provider']>('ALL');
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(SKILL_NODES[0]);

  const filteredCerts = useMemo(() => {
    if (certFilter === 'ALL') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.provider === certFilter);
  }, [certFilter]);

  return (
    <section
      id="credentials"
      className="scroll-mt-16 border-y border-paper-border bg-paper py-20 text-ink-dark sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal-slice max-w-2xl pb-12">
          <p className="font-mono text-xs font-medium tracking-wider text-forest uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink-dark sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-dark sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="reveal-slice rounded-2xl border border-paper-border bg-paper-surface p-6 shadow-[0_1px_2px_rgba(17,22,19,0.04)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-paper-border pb-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D1E7DC] bg-forest-soft text-forest">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-medium tracking-wider text-forest uppercase">
                  {copy.eduKicker}
                </div>
                <h3 className="mt-0.5 text-xl font-semibold tracking-[-0.02em] text-ink-dark sm:text-2xl">
                  {EDUCATION.institution}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-lg border border-paper-border bg-paper-subtle px-3 py-1.5 text-muted-dark">
                {EDUCATION.period[locale]}
              </span>
              <span className="rounded-lg border border-[#D1E7DC] bg-forest-soft px-3 py-1.5 font-semibold text-forest-strong tabular-nums">
                GPA {EDUCATION.gpa}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm font-medium text-ink-dark sm:text-base">
            {EDUCATION.degree[locale]}
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {EDUCATION.honors.map((honor) => (
              <div
                key={honor.badge}
                className="rounded-xl border border-paper-border bg-paper p-4"
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-forest">
                  <Award className="h-3.5 w-3.5" />
                  <span>{honor.badge}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-dark">
                  {honor.text[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-slice mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-forest uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>{copy.certsKicker}</span>
              </div>
              <p className="mt-1 text-sm text-muted-dark">
                {CERTIFICATIONS.length} {copy.certsSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'AWS', 'OCI', 'AI / GPU'] as const).map((provider) => {
                const count =
                  provider === 'ALL'
                    ? CERTIFICATIONS.length
                    : CERTIFICATIONS.filter((c) => c.provider === provider).length;
                const active = certFilter === provider;
                return (
                  <button
                    key={provider}
                    type="button"
                    onClick={() => setCertFilter(provider)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-ink-dark text-paper-surface'
                        : 'border border-paper-border bg-paper-surface text-muted-dark hover:border-forest/50 hover:text-ink-dark'
                    }`}
                  >
                    <span>{provider === 'ALL' ? copy.allCerts : provider}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-paper-surface/70' : 'text-muted-dark/70'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-paper-border bg-paper-surface p-5 shadow-[0_1px_2px_rgba(17,22,19,0.03)] transition-colors hover:border-forest/50"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span
                      className={`rounded-md px-2 py-0.5 font-medium ${
                        cert.provider === 'AWS'
                          ? 'bg-forest-soft text-forest-strong'
                          : cert.provider === 'OCI'
                            ? 'bg-paper-subtle text-forest'
                            : 'bg-paper-subtle text-ink-dark'
                      }`}
                    >
                      {cert.provider}
                    </span>
                    <span className="text-muted-dark">{cert.issued}</span>
                  </div>
                  <h4 className="mt-3 text-sm leading-snug font-medium text-ink-dark transition-colors group-hover:text-forest">
                    {cert.name}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-paper-border pt-3 text-xs font-medium text-muted-dark transition-colors group-hover:text-forest">
                  <span>{copy.verifyBadge}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="reveal-slice mt-16 border-t border-paper-border pt-14">
          <div className="max-w-2xl pb-6">
            <p className="font-mono text-xs font-medium tracking-wider text-forest uppercase">
              {copy.stackKicker}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-dark sm:text-base">
              {copy.stackSubtitle}
            </p>
          </div>

          <div className="mb-6 flex min-h-[112px] flex-col justify-between rounded-2xl border border-paper-border bg-paper-surface p-5 shadow-[0_1px_2px_rgba(17,22,19,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {selectedSkill ? (
                  <>
                    <span className="font-mono font-semibold text-ink-dark">
                      {selectedSkill.name}
                    </span>
                    <span className="text-muted-dark">· {copy.activeProof}</span>
                  </>
                ) : (
                  <span className="text-muted-dark">{copy.hint}</span>
                )}
              </div>

              {selectedSkill && (
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-paper-border px-2.5 py-1 text-xs font-medium text-muted-dark transition-colors hover:border-ink-dark/30 hover:text-ink-dark"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{copy.clearSelection}</span>
                </button>
              )}
            </div>

            <div className="mt-4 flex min-h-[34px] flex-wrap items-center gap-2">
              {selectedSkill ? (
                selectedSkill.proofRefs.map((refId) => {
                  const proof = PROOF_LABELS[refId];
                  if (!proof) return null;
                  return (
                    <button
                      key={refId}
                      type="button"
                      onClick={() => onJumpTo(proof.anchor)}
                      className="group inline-flex items-center gap-2 rounded-lg border border-[#D1E7DC] bg-forest-soft px-3 py-1.5 text-xs font-medium text-ink-dark transition-colors hover:border-forest hover:bg-forest hover:text-paper-surface"
                    >
                      <span className="font-mono text-[10px] font-semibold text-forest-strong group-hover:text-paper-surface/80">
                        {proof.kind}
                      </span>
                      <span>{proof.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-forest group-hover:text-paper-surface" />
                    </button>
                  );
                })
              ) : (
                <span className="font-mono text-xs text-muted-dark/60">—</span>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {copy.layers.map((layer) => {
              const nodes = SKILL_NODES.filter((node) => node.layer === layer.id);
              return (
                <div
                  key={layer.id}
                  className="rounded-2xl border border-paper-border bg-paper-surface p-6"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-paper-border pb-3">
                    <h4 className="text-sm font-semibold text-ink-dark">
                      {layer.title}
                    </h4>
                    <span className="font-mono text-xs text-muted-dark tabular-nums">
                      {nodes.length}
                    </span>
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
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                            isSelected
                              ? 'border-ink-dark bg-ink-dark font-medium text-paper-surface'
                              : sharesProof
                                ? 'border-forest/50 bg-forest-soft text-ink-dark hover:border-forest'
                                : 'border-paper-border bg-paper text-muted-dark hover:border-ink-dark/30 hover:text-ink-dark'
                          }`}
                        >
                          <span>{node.name}</span>
                          <span
                            className={`text-[10px] tabular-nums ${
                              isSelected
                                ? 'text-signal'
                                : sharesProof
                                  ? 'text-forest-strong'
                                  : 'text-muted-dark/70'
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
      </div>
    </section>
  );
}
