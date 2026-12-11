"use client";
import { useState } from "react";

export function ContactForm({ interest = "", summary = "" }: { interest?: string; summary?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/proposal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Something went wrong");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "done")
    return <p role="status" className="rounded-2xl border border-cyan/40 bg-cyan/10 p-6 text-white">Thanks — your request is in. We&apos;ll reply with next steps shortly.</p>;

  const field = "mt-1 w-full rounded-lg border border-white/15 bg-ink-2 px-4 py-3 text-white placeholder:text-slate-soft focus:border-cyan";
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm">Name<input required name="name" autoComplete="name" className={field} /></label>
        <label className="text-sm">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
      </div>
      <label className="block text-sm">Company (optional)<input name="company" autoComplete="organization" className={field} /></label>
      <label className="block text-sm">I&apos;m interested in
        <select name="interest" defaultValue={interest || "build"} className={field}>
          <option value="build">Stackro Build — technology</option>
          <option value="launch">Stackro Launch — business formation</option>
          <option value="grow">Stackro Grow — marketing</option>
          <option value="multiple">More than one</option>
        </select>
      </label>
      <label className="block text-sm">Tell us about your project
        <textarea required name="message" rows={6} defaultValue={summary} className={field} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state === "error" && <p role="alert" className="text-sm text-red-400">{err}</p>}
      <button disabled={state === "sending"} className="rounded-full bg-cyan px-6 py-3 font-semibold text-ink transition hover:bg-white disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
