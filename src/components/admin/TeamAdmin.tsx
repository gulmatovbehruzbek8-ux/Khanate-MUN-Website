"use client";

import { useEffect, useState } from "react";
import FocusPicker, { SQUARE_BOX } from "./FocusPicker";
import { focusStyle, type Focus } from "@/lib/focus";

interface Member {
  name: string;
  role: string;
  photo: string | null;
  focus?: Focus;
}

/** Shrinks a photo in the browser (square-ish avatars need little more than 800px). */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
  if (!blob) throw new Error("Could not read that image");
  return blob;
}

export default function TeamAdmin() {
  const [team, setTeam] = useState<Member[]>([]);
  const [savedTeam, setSavedTeam] = useState<Member[]>([]);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [openFocus, setOpenFocus] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/admin/team", { cache: "no-store" })
      .then((r) => (r.status === 401 ? (location.reload(), null) : r.json()))
      .then((d) => {
        if (!d?.team) return;
        setTeam(d.team);
        setSavedTeam(structuredClone(d.team));
      })
      .catch(() => setErr("Could not load the team."));
  }, []);

  function edit(fn: (t: Member[]) => void) {
    setTeam((t) => {
      const n = structuredClone(t);
      fn(n);
      return n;
    });
    setDirty(true);
    setMsg("");
  }

  function move(i: number, d: number) {
    setOpenFocus(null);
    edit((t) => {
      const j = i + d;
      if (j >= 0 && j < t.length) [t[i], t[j]] = [t[j], t[i]];
    });
  }

  function discard() {
    setTeam(structuredClone(savedTeam));
    setDirty(false);
    setOpenFocus(null);
    setMsg("");
    setErr("");
  }

  async function upload(i: number, file: File | undefined) {
    if (!file) return;
    setErr("");
    setMsg("Uploading photo…");
    try {
      const fd = new FormData();
      fd.append("file", await shrink(file), "photo.jpg");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.status === 401) return location.reload();
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.url) throw new Error();
      edit((t) => {
        t[i].photo = j.url;
        delete t[i].focus;
      });
      setMsg("Photo uploaded. Press Save changes to keep it.");
    } catch {
      setMsg("");
      setErr("Could not upload that photo. Try a JPG or PNG.");
    }
  }

  async function save() {
    setBusy(true);
    setErr("");
    setMsg("Saving…");
    const res = await fetch("/api/admin/team", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ team }),
      signal: AbortSignal.timeout(50000),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      const d = await res.json();
      setTeam(d.team);
      setSavedTeam(structuredClone(d.team));
      setDirty(false);
      setMsg("Saved. The public site updates within a minute.");
    } else {
      setMsg("");
      const j = res ? await res.json().catch(() => ({})) : {};
      setErr(
        !res ? "No answer from the server (timed out). Try again."
        : res.status === 400 ? "Add at least one member with a name."
        : res.status === 401 ? "You were signed out. Reload and sign in again."
        : `Could not save (HTTP ${res.status}${j?.detail ? `: ${j.detail}` : ""}). Try again.`,
      );
    }
  }

  return (
    <main className="wrap adm-main ed">
      <div className="adm-note">
        Note: The public Team page is currently configured in <code>src/content/site.ts</code>, so edits here are saved to the store but do not appear on the public Team page.
      </div>

      <div className="adm-panel ed-sticky">
        <div className="adm-row">
          <button type="button" className="btn" onClick={save} disabled={busy || !dirty}>
            {busy ? "Saving…" : "Save changes"}
          </button>
          {dirty && (
            <button type="button" className="btn ghost" onClick={discard} disabled={busy}>
              Discard edits
            </button>
          )}
          <span className="adm-msg" role="status">{dirty && !msg ? "Unsaved changes" : msg}</span>
        </div>
        {err && (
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
            {err}
          </div>
        )}
      </div>

      <section className="adm-panel">
        <h2>Team ({team.length})</h2>
        {team.map((m, i) => (
          <div className="ed-item-row" key={i}>
            <div className="ed-inline">
              {m.photo ? (
                <div style={{ width: 56, height: 56, borderRadius: 10, overflow: "hidden", background: "#e6dfcf", flex: "none" }}>
                  <img src={m.photo} alt="" width={56} height={56} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", ...focusStyle(m.focus) }} />
                </div>
              ) : (
                <div style={{ width: 56, height: 56, borderRadius: 10, background: "#e6dfcf", flex: "none" }} />
              )}
              <input aria-label="Name" placeholder="Name" value={m.name} maxLength={80} onChange={(e) => edit((t) => { t[i].name = e.target.value; })} />
              <input aria-label="Role" placeholder="Role" value={m.role} maxLength={80} onChange={(e) => edit((t) => { t[i].role = e.target.value; })} />
            </div>
            <div className="ed-inline">
              <label className="btn ghost ed-file" htmlFor={`tp-${i}`}>{m.photo ? "Change photo" : "Add photo"}</label>
              <input id={`tp-${i}`} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { upload(i, e.target.files?.[0]); e.target.value = ""; }} />
              {m.photo && <button type="button" className="btn ghost" onClick={() => setOpenFocus(openFocus === i ? null : i)}>{openFocus === i ? "Close" : "Adjust crop"}</button>}
              {m.photo && (
                <button
                  type="button"
                  className="ed-x"
                  onClick={() => {
                    setOpenFocus(null);
                    edit((t) => { t[i].photo = null; delete t[i].focus; });
                  }}
                >
                  Remove photo
                </button>
              )}
              <button type="button" className="btn ghost" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
              <button type="button" className="btn ghost" onClick={() => move(i, 1)} disabled={i === team.length - 1} aria-label="Move down">↓</button>
              <button
                type="button"
                className="ed-x"
                onClick={() => {
                  setOpenFocus(null);
                  edit((t) => { t.splice(i, 1); });
                }}
              >
                Remove
              </button>
            </div>
            {m.photo && openFocus === i && (
              <FocusPicker
                src={m.photo}
                focus={m.focus}
                onChange={(f) => edit((t) => { t[i].focus = f; })}
                boxes={SQUARE_BOX}
              />
            )}
          </div>
        ))}
        <button type="button" className="btn ghost" onClick={() => edit((t) => { t.push({ name: "", role: "", photo: null }); })}>+ Add member</button>
      </section>
    </main>
  );
}
