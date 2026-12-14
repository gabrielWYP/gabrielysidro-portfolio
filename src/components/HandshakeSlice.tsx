import { ArrowUpRight, Check, Copy, Download, Globe2, Mail } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/profile';
import type { Locale } from '../types/portfolio';

interface HandshakeSliceProps {
  locale: Locale;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

export function HandshakeSlice({ locale, emailCopied, onCopyEmail }: HandshakeSliceProps) {
  const copy = UI_COPY[locale].handshake;

  return (
    <footer id="contact" className="scroll-mt-16 bg-obsidian pt-20 pb-12 text-ink-light">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal-slice grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-surface px-3.5 py-1.5 text-xs text-ink-light">
              <span className="h-2 w-2 rounded-full bg-emerald-live" />
              <span>{copy.availability}</span>
            </div>

            <p className="mt-6 font-mono text-xs font-medium tracking-wider text-signal uppercase">
              {copy.kicker}
            </p>
            <h2 className="mt-2.5 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl">
              <span className="block">{copy.titleLine1}</span>
              <span className="block text-muted-light">{copy.titleLine2}</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-light sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <button
              type="button"
              onClick={onCopyEmail}
              className="flex w-full items-center justify-between gap-3 rounded-lg bg-signal px-5 py-3.5 text-sm font-medium text-obsidian transition-all hover:brightness-95"
            >
              <span>{emailCopied ? copy.emailCopied : `${copy.copyEmail} (${PROFILE.email})`}</span>
              {emailCopied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
            </button>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFilename}
              className="flex w-full items-center justify-between gap-3 rounded-lg border border-obsidian-border bg-obsidian-surface px-5 py-3.5 text-sm font-medium text-ink-light transition-colors hover:border-signal/60"
            >
              <span>{copy.downloadCv}</span>
              <Download className="h-4 w-4 shrink-0 text-muted-light" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex w-full items-center justify-between rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-5 py-3 text-xs font-medium text-muted-light transition-colors hover:border-signal/50 hover:text-ink-light"
            >
              <span className="flex items-center gap-2 font-mono">
                <Mail className="h-4 w-4 text-muted-light" />
                {PROFILE.email}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-4 py-3 text-xs font-medium text-ink-light transition-colors hover:border-signal/50 hover:text-signal"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-obsidian-border bg-obsidian-surface/60 px-4 py-3 text-xs font-medium text-ink-light transition-colors hover:border-signal/50 hover:text-signal"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-obsidian-border pt-6 text-xs text-muted-light md:flex-row md:items-center">
          <span className="font-mono">{copy.footerNode}</span>

          <div className="flex flex-wrap items-center gap-2">
            <Globe2 className="h-3.5 w-3.5 text-muted-light" />
            {PROFILE.languages.map((lang) => (
              <span
                key={lang.code}
                className="rounded-md border border-obsidian-border bg-obsidian-surface px-2.5 py-1 font-mono text-[11px]"
              >
                <strong className="font-medium text-ink-light">{lang.code}</strong> · {lang.level[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
