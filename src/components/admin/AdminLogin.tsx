"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res?.ok) {
      location.reload();
      return;
    }
    setBusy(false);
    setError(
      !res
        ? "Network error. Please try again."
        : res.status === 429
          ? "Too many attempts. Wait a few minutes."
          : "Wrong password.",
    );
  }

  return (
    <main className="adm-center">
      <form className="adm-card" onSubmit={submit}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src="/logo.jpg"
            alt=""
            width={52}
            height={52}
            style={{ borderRadius: "50%", border: "2px solid rgba(0, 180, 198, 0.45)", flexShrink: 0 }}
          />
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)" }}>
              KhanateMUN
            </div>
            <h1 style={{ margin: 0 }}>Admin Console</h1>
          </div>
        </div>
        <p style={{ fontSize: 14 }}>
          Sign in to manage delegate registrations, seasons, and site settings.
        </p>

        <label htmlFor="password" style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Password</span>
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              required
              autoFocus
              autoComplete="current-password"
              style={{ paddingRight: 64, width: "100%" }}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? "Hide password" : "Show password"}
              style={{
                position: "absolute",
                right: 8,
                background: "none",
                border: 0,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 700,
                color: "var(--mute)",
                padding: "4px 6px",
              }}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        {error && (
          <div
            className="err"
            role="alert"
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              borderRadius: 8,
              padding: "10px 12px",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {error}
          </div>
        )}

        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Checking…" : "Sign in"}
        </button>

        <div style={{ textAlign: "center", fontSize: 13 }}>
          <Link href="/" style={{ color: "var(--mute)", textDecoration: "none", fontWeight: 600 }}>
            ← Back to website
          </Link>
        </div>
      </form>
    </main>
  );
}
