"use client";

import { useState, type FormEvent } from "react";
import type { Dict } from "@/lib/dictionaries";

type State = "idle" | "sending" | "done" | "error";

export default function ContactForm({ dict }: { dict: Dict }) {
  const [state, setState] = useState<State>("idle");
  const [errMsg, setErrMsg] = useState("");
  const [hp, setHp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hp_c9: hp, name, email, subject, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState("error");
        if (data.error === "fields") setErrMsg(dict.cf_err_fields);
        else if (data.error === "rate") setErrMsg(dict.cf_err_rate);
        else if (data.error === "not_configured") setErrMsg(dict.cf_err_cfg);
        else setErrMsg(dict.err_generic);
        return;
      }
      setState("done");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setState("error");
      setErrMsg(dict.err_generic);
    }
  }

  if (state === "done") {
    return (
      <div className="card okbox">
        <h3>{dict.cf_ok}</h3>
        <div className="cta" style={{ marginTop: 18 }}>
          <button type="button" className="btn ghost" onClick={() => setState("idle")}>
            {dict.cf_again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <div style={{ marginBottom: 4 }}>
        <h3 style={{ fontSize: 22, marginBottom: 6 }}>{dict.cf_h}</h3>
        <p style={{ margin: 0, color: "var(--mute)", fontSize: 15 }}>{dict.cf_p}</p>
      </div>

      <input
        type="text"
        name="hp_c9"
        value={hp}
        onChange={(e) => setHp(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0, width: 1, height: 1 }}
      />

      <div className="row">
        <label>
          <span>{dict.cf_name}</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
          />
        </label>
        <label>
          <span>{dict.cf_email}</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={160}
          />
        </label>
      </div>

      <label>
        <span>{dict.cf_subject}</span>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          maxLength={140}
        />
      </label>

      <label>
        <span>{dict.cf_msg}</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={3000}
          style={{ resize: "vertical" }}
        />
      </label>

      {state === "error" && (
        <div className="err" role="alert">
          {errMsg}
        </div>
      )}

      <button type="submit" className="btn" disabled={state === "sending"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        {state === "sending" ? dict.sending : dict.cf_send}
      </button>
    </form>
  );
}
