"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Lock } from "lucide-react";
import Turnstile, { verifyTurnstile, type TurnstileHandle } from "@/components/Turnstile";

/**
 * Lead form used in the hero of service landing pages.
 * Layout: two fields per row, budget in INR, consent, Cloudflare Turnstile, EmailJS.
 */

export const INR_BUDGETS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000+",
];

export type LeadSelect = { name: string; label: string; placeholder: string; options: string[] };

type Props = {
  id?: string;
  title: string;
  subtitle: string;
  submitLabel: string;
  /** Used in the email "service" field, e.g. "Healthcare Website". */
  servicePrefix: string;
  /** Extra dropdowns (1 or 2). The first one is also sent as "company". */
  selects: LeadSelect[];
  messagePlaceholder: string;
  budgets?: string[];
  /** Small privacy note under the button. */
  note?: string;
};

const inputCls =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-[13px] text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

export default function LeadForm({
  id = "consultation-form",
  title,
  subtitle,
  submitLabel,
  servicePrefix,
  selects,
  messagePlaceholder,
  budgets = INR_BUDGETS,
  note = "Your information is safe with us and will only be used to respond to your enquiry.",
}: Props) {
  const emptySelects = Object.fromEntries(selects.map((s) => [s.name, ""]));
  const empty = { name: "", email: "", phone: "", budget: "", message: "", website: "", ...emptySelects };

  const [form, setForm] = useState<Record<string, string>>(empty);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const captchaRef = useRef<TurnstileHandle>(null);
  const [captchaToken, setCaptchaToken] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Honeypot: bots fill the hidden "website" field, humans never see it.
    if (form.website) {
      setStatus("success");
      return;
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!consent) {
      setError("Please agree to be contacted about your enquiry.");
      return;
    }

    setSubmitting(true);
    setStatus("idle");
    if (!(await verifyTurnstile(captchaToken))) {
      setError("Please complete the security check and try again.");
      captchaRef.current?.reset();
      setSubmitting(false);
      return;
    }

    try {
      await emailjs.send(
        "service_cpimxvx",
        "template_1jx7d4f",
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          phone: form.phone.trim(),
          company: form[selects[0]?.name] ?? "",
          service: `${servicePrefix} - ${selects.map((s) => `${s.label}: ${form[s.name]}`).join(", ")}`,
          budget: form.budget,
          message: form.message.trim(),
        },
        "p9vpnTJbkTsiHCJi5"
      );
      setStatus("success");
      setForm(empty);
      setConsent(false);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    } finally {
      setSubmitting(false);
      captchaRef.current?.reset();
    }
  };

  const renderSelect = (name: string, placeholder: string, options: string[]) => (
    <div className="relative" key={name}>
      <select
        name={name}
        value={form[name]}
        onChange={onChange}
        required
        className={`${inputCls} appearance-none pr-9 ${form[name] ? "" : "text-gray-400"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-gray-800">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
    </div>
  );

  // Dropdowns after the first one are paired with the budget, two per row.
  const restSelects = [
    ...selects.slice(1).map((s) => renderSelect(s.name, s.placeholder, s.options)),
    renderSelect("budget", "Estimated Budget *", budgets),
  ];
  const rows: JSX.Element[][] = [];
  for (let i = 0; i < restSelects.length; i += 2) rows.push(restSelects.slice(i, i + 2));

  return (
    <div id={id} className="rounded-xl bg-white p-6 shadow-[0_20px_60px_-15px_rgba(30,64,175,0.35)] ring-1 ring-slate-100 md:p-7">
      <h2 className="text-2xl font-bold leading-tight text-[#0f1f3d]">{title}</h2>
      <p className="mt-2 text-sm text-gray-600">{subtitle}</p>

      {status === "success" ? (
        <div className="mt-6 rounded-xl bg-green-50 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
          <p className="mt-3 font-semibold text-green-700">Thank you! Your enquiry has been sent.</p>
          <p className="mt-1 text-sm text-green-700/80">Our team will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="name" value={form.name} onChange={onChange} required minLength={2} maxLength={80} placeholder="Full Name *" className={inputCls} />
            <input name="phone" type="tel" value={form.phone} onChange={onChange} required maxLength={18} placeholder="Phone Number *" className={inputCls} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="email" type="email" value={form.email} onChange={onChange} required maxLength={120} placeholder="Work Email Address *" className={inputCls} />
            {selects[0] && renderSelect(selects[0].name, selects[0].placeholder, selects[0].options)}
          </div>
          {rows.map((row, i) => (
            <div key={i} className={`grid gap-3 ${row.length === 2 ? "sm:grid-cols-2" : ""}`}>
              {row}
            </div>
          ))}
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            required
            minLength={10}
            maxLength={2000}
            rows={2}
            placeholder={messagePlaceholder}
            className={inputCls}
          />

          {/* Honeypot (hidden from people) */}
          <input name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <label className="flex items-start gap-2 text-xs text-gray-600">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-blue-600"
            />
            I agree to be contacted by SVM IT Solution regarding this enquiry.
          </label>

          <Turnstile ref={captchaRef} onVerify={setCaptchaToken} />

          {error && <p className="text-xs text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Sending..." : submitLabel}
            {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>
          {status === "error" && (
            <p className="text-center text-xs text-red-600">Something went wrong. Please try again or call +91 6388744723.</p>
          )}
          <p className="flex items-start justify-center gap-1.5 text-center text-[11px] leading-snug text-gray-500">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {note}
          </p>
        </form>
      )}
    </div>
  );
}
