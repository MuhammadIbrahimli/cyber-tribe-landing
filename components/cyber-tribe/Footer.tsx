import type { SVGProps } from "react";
import { siteConfig, getWhatsAppBronLink } from "@/lib/site";

function IconInstagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm10 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 .001 6.001A3 3 0 0 0 12 9z" />
    </svg>
  );
}

function IconTiktok(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.6 5.82s.51.5 1.28.65v2.28a4.7 4.7 0 0 1-1.5-.11v4.41c0 3.5-3 6.12-6.47 5.25a5.23 5.23 0 0 1-3.85-6.03 5.2 5.2 0 0 1 6.92-3.67v2.46a2.94 2.94 0 0 0-1.95-.08 2.7 2.7 0 0 0-1.78 3.15 2.66 2.66 0 0 0 3.6 1.9c1.56-.58 1.83-2.2 1.83-3.6V2h2.72c.15.75.5 1.44.98 1.82z" />
    </svg>
  );
}

function IconDiscord(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.244.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function Footer() {
  const wa = getWhatsAppBronLink();
  const {
    addressLines,
    phoneDisplay,
    phoneTel,
    workingHours,
    discordUrl,
    instagramUrl,
    tiktokUrl,
    mapsEmbedUrl,
    mapsOpenUrl,
  } = siteConfig;

  return (
    <footer className="relative mt-4 overflow-hidden border-t border-red-900/40 bg-[#020203]">
      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 md:px-6 md:pb-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-display text-lg font-bold text-red-500">
              {siteConfig.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-zinc-400">
              İş vaxtı:{" "}
              <span className="font-medium text-zinc-200">{workingHours}</span>
            </p>
            <p className="mt-4">
              <a
                href={`tel:${phoneTel}`}
                className="text-lg font-semibold text-white underline-offset-4 hover:text-red-400 hover:underline"
              >
                {phoneDisplay}
              </a>
            </p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-red-400 hover:underline"
            >
              WhatsApp ilə əlaqə
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition hover:text-indigo-400"
                aria-label="Discord"
              >
                <IconDiscord className="h-7 w-7" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition hover:text-red-400"
                aria-label="Instagram"
              >
                <IconInstagram className="h-7 w-7" />
              </a>
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition hover:text-red-400"
                aria-label="TikTok"
              >
                <IconTiktok className="h-7 w-7" />
              </a>
            </div>
          </div>

          <div className="min-h-[220px] overflow-hidden rounded-xl border border-red-900/40 bg-zinc-900/40 shadow-inner shadow-black/40">
            <iframe
              title="Xəritə — Cyber Tribe"
              src={mapsEmbedUrl}
              className="h-[280px] w-full border-0 md:h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="border-t border-red-900/30 px-3 py-2 text-center">
              <a
                href={mapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-red-400 hover:underline md:text-sm"
              >
                Google Maps-də aç (dəqiq yer)
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} {siteConfig.name}. Bütün hüquqlar saxlanılır.
        </p>
      </div>
    </footer>
  );
}
