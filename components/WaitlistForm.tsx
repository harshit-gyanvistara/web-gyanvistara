"use client";
import { useState } from "react";
import { BOARDS, check, FIELDS, ROLES, type Field } from "@/lib/waitlist";

type F = Record<Field, string> & { website: string };
const empty: F = { name: "", email: "", phone: "", school: "", role: "", board: "", city: "", website: "" };

export default function WaitlistForm() {
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  const set = (k: keyof F, v: string) => {
    setF((o) => ({ ...o, [k]: v }));
    if (k !== "website" && err[k]) setErr((o) => ({ ...o, [k]: check(k, v) }));
  };
  const blur = (k: Field) => setErr((o) => ({ ...o, [k]: check(k, f[k]) }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Partial<Record<Field, string>> = {};
    FIELDS.forEach((k) => { const m = check(k, f[k]); if (m) errs[k] = m; });
    setErr(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (r.ok) { setStatus("ok"); return; }
      if (r.status === 400) {
        const j = await r.json().catch(() => ({}));
        if (j.errors) { setErr(j.errors); setStatus("idle"); return; }
      }
      setStatus("fail");
    } catch { setStatus("fail"); }
  }

  const field = (k: Field, label: string, input: React.ReactNode) => (
    <div className="ds-field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {err[k] && <p className="ds-error" id={`e-${k}`} role="alert">{err[k]}</p>}
    </div>
  );
  const common = (k: Field) => ({
    id: `f-${k}`, name: k, value: f[k],
    "aria-invalid": !!err[k], "aria-describedby": err[k] ? `e-${k}` : undefined,
    onBlur: () => blur(k),
  });

  return (
    <div className="ds-window ds-form" aria-live="polite">
      {status === "ok" ? (
        <div className="ds-done">
          <svg aria-hidden viewBox="0 0 52 52" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 15-17" /></svg>
          <h3>You&apos;re on the list!</h3>
          <p>We&apos;ll email you when Gyanvistara opens for your school.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {status === "fail" && (
            <p className="ds-alert" role="alert">Something went wrong and we couldn&apos;t save your spot. Please try again in a moment.</p>
          )}
          <div className="ds-row2">
            {field("name", "Full name", <input type="text" autoComplete="name" {...common("name")} onChange={(e) => set("name", e.target.value)} />)}
            {field("email", "Email", <input type="email" autoComplete="email" {...common("email")} onChange={(e) => set("email", e.target.value)} />)}
          </div>
          <div className="ds-row2">
            {field("phone", "Mobile number", <input type="tel" inputMode="tel" autoComplete="tel-national" {...common("phone")} onChange={(e) => set("phone", e.target.value)} />)}
            {field("role", "Role", <select {...common("role")} onChange={(e) => set("role", e.target.value)}><option value="">Select…</option>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>)}
          </div>
          {field("school", "School", <input type="text" autoComplete="organization" {...common("school")} onChange={(e) => set("school", e.target.value)} />)}
          <div className="ds-row2">
            {field("board", "Board", <select {...common("board")} onChange={(e) => set("board", e.target.value)}><option value="">Select…</option>{BOARDS.map((r) => <option key={r}>{r}</option>)}</select>)}
            {field("city", "School city", <input type="text" autoComplete="address-level2" {...common("city")} onChange={(e) => set("city", e.target.value)} />)}
          </div>
          <div className="ds-hp" aria-hidden="true">
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></label>
          </div>
          <button className="ds-btn ds-block-btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Saving your spot…" : status === "fail" ? "Try again" : "Join the waitlist"}
          </button>
        </form>
      )}
    </div>
  );
}
