import { EXPERIENCES } from '../data/experience';
import { UI_COPY } from '../data/profile';
import type { Locale } from '../types/portfolio';

interface TrackSliceProps {
  locale: Locale;
}

export function TrackSlice({ locale }: TrackSliceProps) {
  const copy = UI_COPY[locale].track;

  return (
    <section
      id="experience"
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

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="reveal-slice rounded-2xl border border-paper-border bg-paper-surface p-6 shadow-[0_1px_2px_rgba(17,22,19,0.04)] sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <div className="font-mono text-xs text-muted-dark">
                    {exp.period[locale]}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink-dark">
                    {exp.company}
                  </h3>
                  {exp.client && (
                    <div className="mt-0.5 text-sm font-medium text-forest">
                      {exp.client}
                    </div>
                  )}
                  <div className="mt-2 text-sm font-medium text-ink-dark/90">
                    {exp.role[locale]}
                  </div>
                  <div className="mt-1 text-xs text-muted-dark">
                    {exp.location[locale]} · {exp.domain}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-paper-subtle px-2.5 py-1 font-mono text-[11px] text-muted-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-paper-border pt-5 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="mb-3 font-mono text-[11px] font-medium tracking-wider text-forest uppercase">
                    {copy.impactLabel}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {exp.impact.map((item) => (
                      <div
                        key={item.metric}
                        className="rounded-xl border border-[#D1E7DC] bg-forest-soft/70 p-3.5"
                      >
                        <div className="font-mono text-sm font-semibold text-forest-strong tabular-nums">
                          {item.metric}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-dark/85">
                          {item.detail[locale]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-5 border-t border-paper-border pt-4 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[11px] font-medium tracking-wider text-muted-dark uppercase">
                        {copy.problemLabel}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-dark">
                        {exp.problem[locale]}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] font-medium tracking-wider text-muted-dark uppercase">
                        {copy.archLabel}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-dark">
                        {exp.architecture[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
