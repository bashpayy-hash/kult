import Link from "next/link";
import { Horizon, Logo, Mark } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import type { Dict, Lang } from "@/lib/i18n/dicts";

export function SiteHeader({ lang, t, logoHref = "/" }: { lang: Lang; t: Dict; logoHref?: string }) {
  return (
    <header className="px-edge flex h-16 items-center justify-between gap-4 md:h-20">
      <Logo href={logoHref} />
      <div className="flex items-center gap-1 sm:gap-3">
        {/* Visible on phones too: with two sections a header beats a tab bar. */}
        <nav aria-label="Бөлек" className="flex items-center font-[family-name:var(--font-ui)] text-[15px]">
          <Link href="/" className="grid h-11 place-items-center px-2 text-ink-2 transition-colors duration-150 hover:text-ink sm:px-2.5">
            {t.nav.places}
          </Link>
          <Link href="/join" className="grid h-11 place-items-center px-2 text-ink-2 transition-colors duration-150 hover:text-ink sm:px-2.5">
            {t.nav.club}
          </Link>
          {/* Owners looked for a way in and found it only at the foot of the page (user-testing-agent, 15 Nov 2026). */}
          <Link href="/join#partners" className="grid h-11 place-items-center px-2 text-ink-2 transition-colors duration-150 hover:text-ink sm:px-2.5">
            {t.nav.venues}
          </Link>
        </nav>
        <LangSwitch lang={lang} label={t.langLabel} />
      </div>
    </header>
  );
}

export function SiteFooter({ t, flush = false }: { t: Dict; flush?: boolean }) {
  return (
    // `flush`: the page ends on a paper band, so no dark gap before the footer.
    <footer className={`px-edge @container overflow-hidden border-t border-line pt-10 text-[14px] text-ink-3 ${flush ? "mt-0 border-t-0" : "mt-24 md:mt-32"}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* «Көкжиек» (28 Nov 2026): the horn's tip runs out as a horizon line into the brand line. */}
        <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 text-ink-2" aria-label="Бөлек">
          <Horizon size={22} className="-mb-0.5 text-ink-3" />
          <span>{t.brandLine}</span>
        </Link>
        <div className="flex flex-wrap gap-x-6 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
          <Link href="/" className="link-quiet">
            {t.nav.places}
          </Link>
          <Link href="/join" className="link-quiet">
            {t.nav.club}
          </Link>
          <Link href="/join#partners" className="link-quiet">
            {t.nav.venues}
          </Link>
          <Link href="/blat" className="link-quiet">
            {t.nav.blat}
          </Link>
          <Link href="/privacy" className="link-quiet">
            {t.privacyLink}
          </Link>
        </div>
      </div>
      {/* The page ends on the name, huge and fading into the ground (23 Nov 2026,
          «делай тогда, что стоит сделать»); decoration, so hidden from readers. */}
      <p aria-hidden="true" className="footer-word mt-14 md:mt-20">
        <Mark />
        <span>бөлек</span>
      </p>
    </footer>
  );
}
