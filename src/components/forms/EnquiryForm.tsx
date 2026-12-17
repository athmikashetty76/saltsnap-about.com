"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { validateEnquiry, type Enquiry, type EnquiryKind, type FieldErrors } from "@/lib/validation";
import { socials } from "@/content/site";

type Status = "idle" | "loading" | "success" | "error";

const enquiryTypes = ["Digital Marketing", "PR & Business/Founder Stories", "Influencer Marketing", "Video / Social Content", "Saltsnap CRM", "Other"];

export function EnquiryForm({ kind, initialService = "" }: { kind: EnquiryKind; initialService?: string }) {
  const submitting = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (status !== "success") return;
    const card = successRef.current;
    if (!card) return;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as Enquiry;
    data.kind = kind;
    const v = validateEnquiry(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`);
      first?.focus();
      return;
    }
    submitting.current = true;
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
      } else {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success")
    return (
      <motion.div ref={successRef} tabIndex={-1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status" className="flex self-start scroll-mt-28 flex-col items-center rounded-3xl bg-peach px-6 py-9 text-center outline-none md:px-10 md:py-10">
        <div className="flex size-14 items-center justify-center rounded-full bg-coral/10">
          <CheckCircle2 className="size-9 text-coral" aria-hidden="true" />
        </div>
        <h2 className="font-display text-h3 mt-4">Message received!</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/70">Thank you for reaching out to Saltsnap. {kind === "collaborate" ? "We'll get back to you within two working days." : "We'll be in touch soon."}</p>
        <button type="button" onClick={() => { setErrors({}); setServerError(""); setStatus("idle"); }} className="group mt-6 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-coral hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral">
          Send another message <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </motion.div>
    );

  const field = "mt-1.5 w-full rounded-xl border bg-card px-4 py-3 text-base outline-none transition-colors focus:border-ink";
  const err = (k: keyof Enquiry) => (errors[k] ? "border-coral" : "border-ink/15");
  const Msg = ({ k }: { k: keyof Enquiry }) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs text-coral-dark">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Enquiry) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-busy={status === "loading"}>
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="name" className="text-sm font-medium">Name *</label>
        <input id="name" name="name" autoComplete="name" className={`${field} ${err("name")}`} {...aria("name")} />
        <Msg k="name" />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Email *</label>
        <input id="email" name="email" type="email" autoComplete="email" className={`${field} ${err("email")}`} {...aria("email")} />
        <Msg k="email" />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-medium">Phone <span className="text-muted">(optional)</span></label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={`${field} ${err("phone")}`} {...aria("phone")} />
        <Msg k="phone" />
      </div>
      <div>
        <label htmlFor="company" className="text-sm font-medium">{kind === "collaborate" ? "Company" : "Company"} <span className="text-muted">(optional)</span></label>
        <input id="company" name="company" autoComplete="organization" maxLength={150} className={`${field} ${err("company")}`} {...aria("company")} />
        <Msg k="company" />
      </div>
      {kind === "collaborate" && (
        <>
          <div>
            <label htmlFor="service" className="text-sm font-medium">Enquiry type (optional)</label>
            <select id="service" name="service" defaultValue={initialService} className={`${field} ${err("service")}`} {...aria("service")}>
              <option value="">Choose a service</option>
              {enquiryTypes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <Msg k="service" />
          </div>

        </>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium">{kind === "collaborate" ? "Tell us about your idea *" : "Message *"}</label>
        <textarea id="message" name="message" rows={6} className={`${field} resize-y ${err("message")}`} {...aria("message")} />
        <Msg k="message" />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} role="alert" className="flex gap-3 rounded-xl bg-coral/10 p-4 text-sm text-coral-dark sm:col-span-2">
            <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
            <p>
              {serverError}{" "}
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="font-medium underline">DM us on Instagram</a> instead.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-coral hover:text-white disabled:opacity-60">
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              {kind === "collaborate" ? "Send enquiry" : "Send message"}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
