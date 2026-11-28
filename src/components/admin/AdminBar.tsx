"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminBar({ sheetUrl }: { sheetUrl: string | null }) {
  const path = usePathname();
  const tabs = [
    { href: "/admin", label: "Registrations", on: path === "/admin" },
    { href: "/admin/seasons", label: "Seasons", on: path.startsWith("/admin/seasons") },
    { href: "/admin/team", label: "Team", on: path.startsWith("/admin/team") },
  ];

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    location.reload();
  }

  return (
    <header className="adm-bar">
      <div className="wrap">
        <Link href="/admin" className="adm-brand" style={{ textDecoration: "none", color: "inherit" }}>
          <img
            src="/logo.jpg"
            alt=""
            width={34}
            height={34}
            style={{ border: "2px solid rgba(0, 180, 198, 0.55)" }}
          />
          <span style={{ display: "grid", lineHeight: 1.15 }}>
            <b style={{ fontSize: 15, letterSpacing: "-0.01em" }}>KhanateMUN</b>
            <small style={{ fontSize: 11, color: "#00B4C6", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Admin Console
            </small>
          </span>
        </Link>

        <div className="adm-tabs" role="navigation" aria-label="Admin sections">
          {tabs.map((t) => (
            <Link key={t.href} href={t.href} aria-current={t.on ? "page" : undefined}>
              {t.label}
            </Link>
          ))}
        </div>

        <div className="adm-actions">
          <Link className="btn ghost" href="/" title="Open public website">
            Public site ↗
          </Link>
          {sheetUrl && (
            <a className="btn ghost" href={sheetUrl} target="_blank" rel="noreferrer">
              Google Sheet ↗
            </a>
          )}
          <button
            type="button"
            className="btn ghost"
            onClick={logout}
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
