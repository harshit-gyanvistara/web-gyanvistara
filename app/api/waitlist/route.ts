import { NextResponse } from "next/server";
import { check, FIELDS, tenDigits, type Field } from "@/lib/waitlist";

export const runtime = "nodejs";

// Set CORESERVICE_URL per environment. Called from the server only, so the browser never sees it.
const API = process.env.CORESERVICE_URL ?? "http://k8s-gyanvist-gyanvist-a47cf73b3c-467600174.ap-south-1.elb.amazonaws.com/coreservice";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
    if (!b || typeof b !== "object") throw new Error();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // honeypot: pretend success
  if (str(b.website)) return NextResponse.json({ ok: true });

  const f = Object.fromEntries(FIELDS.map((k) => [k, str(b[k])])) as Record<Field, string>;
  const errors: Partial<Record<Field, string>> = {};
  for (const k of FIELDS) {
    const message = check(k, f[k]);
    if (message) errors[k] = message;
  }
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 });

  try {
    const res = await fetch(`${API}/expected/customer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: f.name,
        emailId: f.email,
        phoneNo: tenDigits(f.phone),
        designation: f.role,
        schoolName: f.school,
        schoolBoard: f.board,
        schoolCity: f.city,
        eventName: "Website waitlist",
      }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const reply = await res.json().catch(() => null);
    if (res.ok && reply?.success !== false) return NextResponse.json({ ok: true });
    // Status and message only: never log what the visitor typed.
    console.error("waitlist: API refused", res.status, reply?.message);
  } catch (e) {
    console.error("waitlist: API unreachable", e instanceof Error ? e.name : e);
  }
  return NextResponse.json({ ok: false, error: "Could not save." }, { status: 502 });
}
