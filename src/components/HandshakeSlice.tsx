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
    <footer
      id="handshake"
      className="slice-cut-top relative border-t border-[#B8FF2C]/40 bg-[#080E0A] pt-24 pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="reveal-slice grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 border border-[#00FF87]/40 bg-[#00FF87]/10 px-3 py-1 font-mono text-[11px] tracking-widest text-[#00FF87]">
              <span className="h-2 w-2 rounded-full bg-[#00FF87]" />
              <span>{copy.availability}</span>
            </div>

            <p className="mt-6 font-mono text-xs tracking-[0.22em] text-[#7C9786]">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-[Syne] text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-[#ECF5EE]">
              <span className="block">{copy.titleLine1}</span>
              <span className="block text-[#B8FF2C] acid-glow">{copy.titleLine2}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C7D9CD]">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <button
              type="button"
              onClick={onCopyEmail}
              className="slice-cut-notch flex w-full items-center justify-between gap-3 bg-[#B8FF2C] px-6 py-4 font-mono text-xs font-bold tracking-widest text-[#050706] transition-transform hover:-translate-y-0.5"
            >
              <span>{emailCopied ? copy.emailCopied : copy.copyEmail}</span>
              {emailCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFilename}
              className="slice-cut-notch-sm flex w-full items-center justify-between gap-3 border border-[#00FF87]/70 bg-[#00FF87]/10 px-6 py-3.5 font-mono text-xs font-bold tracking-widest text-[#00FF87] transition-colors hover:bg-[#00FF87] hover:text-[#050706]"
            >
              <span>{copy.downloadCv}</span>
              <Download className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex w-full items-center justify-between border border-[#1B2D22] bg-[#050706] px-6 py-3.5 font-mono text-xs tracking-wider text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#00FF87]" />
                {PROFILE.email}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-[#1B2D22] bg-[#050706] px-4 py-3 font-mono text-xs text-[#ECF5EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-[#1B2D22] bg-[#050706] px-4 py-3 font-mono text-xs text-[#ECF5EE] transition-colors hover:border-[#00FF87] hover:text-[#00FF87]"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Languages Bar */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#1B2D22] pt-6 font-mono text-[11px] text-[#7C9786] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#00FF87]">{copy.footerNode}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Globe2 className="h-3.5 w-3.5 text-[#B8FF2C]" />
            {PROFILE.languages.map((lang) => (
              <span
                key={lang.code}
                className="border border-[#1B2D22] bg-[#050706] px-2 py-0.5 text-[10px]"
              >
                <strong className="text-[#ECF5EE]">{lang.code}</strong> · {lang.level[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
