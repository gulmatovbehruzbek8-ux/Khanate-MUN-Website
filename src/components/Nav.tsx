"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dict, Lang } from "@/lib/dictionaries";
import { site } from "@/content/site";

const pages = [
  { slug: "", key: "n_home" },
  { slug: "about", key: "n_about" },
  { slug: "seasons", key: "n_seasons" },
  { slug: "committees", key: "n_com" },
  { slug: "team", key: "n_team" },
  { slug: "contact", key: "n_contact" },
  { slug: "register", key: "n_reg", mobileOnly: true },
] as const;

export default function Nav({ lang, dict }: { lang: Lang; dict: Dict }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const current = pathname.split("/")[2] ?? "";
  const switchTo = (l: Lang) => pathname.replace(/^\/(en|uz)/, `/${l}`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (p: (typeof pages)[number]) => (
    <Link
      key={p.slug}
      href={`/${lang}${p.slug ? `/${p.slug}` : ""}`}
      aria-current={current === p.slug ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {dict[p.key]}
    </Link>
  );

  return (
    <nav>
      <div className="wrap">
        <Link className="brand" href={`/${lang}`}>
          <img alt="" src="/logo.jpg" width={38} height={38} />
          <span>KhanateMUN</span>
        </Link>
        <div className={`links${open ? " open" : ""}`} id="lk">
          {pages.filter((p) => !("mobileOnly" in p)).map(link)}
          <span className="mobonly">{pages.filter((p) => "mobileOnly" in p).map(link)}</span>
        </div>
        <div className="navr">
          <div className="nav-social">
            <a
              href={site.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram · @KhanateMUN_Official"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram · @khanatemun_official"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
          <div className="lang" role="group" aria-label="Language">
            {(["en", "uz"] as Lang[]).map((l) => (
              <Link key={l} href={switchTo(l)} aria-pressed={l === lang} hrefLang={l} scroll={false}>
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link className="btn navcta" href={`/${lang}/register`}>
            {dict.cta1}
          </Link>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="lk"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
