"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

// Set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree/Basin URL) to deliver submissions.
// Without it the form runs in demo mode and nothing is sent. See docs/OWNER-APPROVALS.md.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export function PrefilledForm() {
  const sp = useSearchParams();
  return <ContactForm interest={sp.get("interest") ?? ""} summary={(sp.get("summary") ?? "").slice(0, 1000)} />;
}

export function ContactForm({ interest = "", summary = "" }: { interest?: string; summary?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data.website) return setState("done"); // honeypot
    if (!ENDPOINT) return setState("done");
    setState("sending");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error("Could not send your request. Please try again.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "done")
    return (
      <p role="status" className="rounded-lg bg-accent-soft p-6">
        {ENDPOINT ? "Your request is in. We'll reply by email with next steps." : "This is a preview of the site. The form isn't connected yet, so nothing was sent."}
      </p>
    );

  const field = "field mt-1.5 text-base font-normal placeholder:text-muted";
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Name<input required name="name" autoComplete="name" className={field} /></label>
        <label className="text-sm font-medium">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
      </div>
      <label className="block text-sm font-medium">Company (optional)<input name="company" autoComplete="organization" className={field} /></label>
      <label className="block text-sm font-medium">What do you need?
        <select name="interest" defaultValue={interest || "automation"} className={field}>
          <option value="automation">Automate a process</option>
          <option value="build">Build software, an app or a website</option>
          <option value="launch">Form a company</option>
          <option value="grow">Digital marketing</option>
          <option value="multiple">More than one</option>
        </select>
      </label>
      <label className="block text-sm font-medium">What should we know?
        <textarea required name="message" rows={7} defaultValue={summary} placeholder="For example: every Monday two people copy orders from email into our stock spreadsheet." className={field} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state === "error" && <p role="alert" className="text-sm text-warn">{err}</p>}
      <button disabled={state === "sending"} className="btn btn-solid disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
