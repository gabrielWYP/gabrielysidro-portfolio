import { useMemo, useState } from 'react';
import { Award, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/experience';
import { UI_COPY } from '../data/profile';
import type { CertificationItem, Locale } from '../types/portfolio';

interface TrackSliceProps {
  locale: Locale;
}

export function TrackSlice({ locale }: TrackSliceProps) {
  const copy = UI_COPY[locale].track;
  const [certFilter, setCertFilter] = useState<'ALL' | CertificationItem['provider']>('ALL');

  const filteredCerts = useMemo(() => {
    if (certFilter === 'ALL') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.provider === certFilter);
  }, [certFilter]);

  return (
    <section
      id="track"
      className="slice-cut-top relative border-t border-[#1B2D22] bg-[#080E0A] py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="reveal-slice flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#B8FF2C]">{copy.kicker}</p>
            <h2 className="mt-3 font-[Syne] text-4xl font-extrabold tracking-tight text-[#ECF5EE] sm:text-5xl lg:text-6xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#7C9786] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Career Pipeline Cards: Problem -> Architecture -> Impact */}
        <div className="space-y-5">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className="reveal-slice slice-cut-notch-sm border border-[#1B2D22] bg-[#050706] p-6 transition-colors hover:border-[#00FF87]/60 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left Meta Column */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#00FF87]">
                    <span className="bg-[#101A14] px-2 py-0.5 text-[#B8FF2C]">
                      0{idx + 1}
                    </span>
                    <span>{exp.period[locale]}</span>
                  </div>

                  <h3 className="mt-3 font-[Syne] text-2xl font-extrabold text-[#ECF5EE] sm:text-3xl">
                    {exp.company}
                  </h3>
                  {exp.client && (
                    <div className="mt-0.5 font-mono text-xs text-[#B8FF2C]">{exp.client}</div>
                  )}
                  <div className="mt-2 text-sm font-semibold text-[#C7D9CD]">
                    {exp.role[locale]}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#7C9786]">
                    {exp.location[locale]} // {exp.domain}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#1B2D22] bg-[#0A100C] px-2 py-0.5 font-mono text-[10px] text-[#7C9786]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Problem / Architecture / Impact Columns */}
                <div className="grid gap-4 border-t border-[#1B2D22] pt-5 lg:col-span-8 lg:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="space-y-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.2em] text-[#7C9786]">
                        {copy.problemLabel}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C7D9CD]">
                        {exp.problem[locale]}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.2em] text-[#00FF87]">
                        {copy.archLabel}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#ECF5EE]">
                        {exp.architecture[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#1B2D22] bg-[#0A100C] p-4">
                    <div className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#B8FF2C]">
                      {copy.impactLabel}
                    </div>
                    <ul className="space-y-3">
                      {exp.impact.map((item) => (
                        <li key={item.metric} className="border-l-2 border-[#B8FF2C] pl-3">
                          <div className="font-mono text-xs font-bold text-[#B8FF2C]">
                            {item.metric}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#C7D9CD]">
                            {item.detail[locale]}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education & Honors Strip */}
        <div className="reveal-slice mt-14 border border-[#1B2D22] bg-[#050706] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B2D22] pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#B8FF2C]/50 bg-[#B8FF2C]/10 text-[#B8FF2C]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-[#00FF87]">
                  {copy.eduKicker}
                </div>
                <h3 className="font-[Syne] text-2xl font-extrabold text-[#ECF5EE]">
                  {EDUCATION.institution}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="border border-[#1B2D22] bg-[#0A100C] px-3 py-1.5 text-[#7C9786]">
                {EDUCATION.period[locale]}
              </span>
              <span className="bg-[#B8FF2C] px-3 py-1.5 font-bold text-[#050706]">
                GPA {EDUCATION.gpa}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm font-medium text-[#C7D9CD] sm:text-base">
            {EDUCATION.degree[locale]}
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {EDUCATION.honors.map((honor) => (
              <div
                key={honor.badge}
                className="border border-[#1B2D22] bg-[#0A100C] p-4"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#B8FF2C]">
                  <Award className="h-3.5 w-3.5" />
                  <span>{honor.badge}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#C7D9CD]">
                  {honor.text[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Credential Vault */}
        <div className="reveal-slice mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#00FF87]">
                <ShieldCheck className="h-4 w-4" />
                <span>{copy.certsKicker}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#7C9786]">
                {CERTIFICATIONS.length} verified cloud, data, ML & GPU credentials
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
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
                    className={`px-3 py-1.5 transition-colors ${
                      active
                        ? 'bg-[#B8FF2C] font-bold text-[#050706]'
                        : 'border border-[#1B2D22] bg-[#050706] text-[#7C9786] hover:border-[#00FF87] hover:text-[#ECF5EE]'
                    }`}
                  >
                    {provider === 'ALL' ? copy.allCerts : provider} [{count}]
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="neon-border-hover group flex flex-col justify-between border border-[#1B2D22] bg-[#050706] p-4"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span
                      className={`px-2 py-0.5 font-bold ${
                        cert.provider === 'AWS'
                          ? 'bg-[#B8FF2C]/15 text-[#B8FF2C]'
                          : cert.provider === 'OCI'
                            ? 'bg-[#00FF87]/15 text-[#00FF87]'
                            : 'bg-[#ECF5EE]/15 text-[#ECF5EE]'
                      }`}
                    >
                      {cert.provider}
                    </span>
                    <span className="text-[#7C9786]">{cert.issued}</span>
                  </div>
                  <h4 className="mt-3 text-sm font-semibold leading-snug text-[#ECF5EE] transition-colors group-hover:text-[#B8FF2C]">
                    {cert.name}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#1B2D22] pt-2.5 font-mono text-[10px] tracking-widest text-[#7C9786] group-hover:text-[#00FF87]">
                  <span>{copy.verifyBadge}</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
