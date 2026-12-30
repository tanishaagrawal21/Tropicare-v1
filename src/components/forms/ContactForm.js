"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { submitContact } from "@/actions/contact";

const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/60 transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand-soft";

function Field({ label, name, optional, className = "", ...props }) {
  const Tag = props.rows ? "textarea" : "input";
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </span>
      <Tag name={name} required={!optional} className={inputClass} {...props} />
    </label>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, null);
  // Refill fields after a failed send; React resets the form to these defaults
  const v = state?.values ?? {};

  // Success pop-up (Sonner) plus the tracking signal for Google Tag Manager
  useEffect(() => {
    if (!state?.ok) return;
    toast.success("Enquiry submitted", { description: state.message, duration: 6000 });
    // Tells Google Tag Manager a real enquiry was sent (used for Google Ads conversion tracking)
    if (state.sent) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "enquiry_submitted" });
    }
  }, [state]);

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2">
      <Field label="Your name" name="name" autoComplete="name" maxLength={100} defaultValue={v.name} />
      <Field label="Firm name" name="firm" autoComplete="organization" maxLength={150} defaultValue={v.firm} />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={v.email} />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={20} optional defaultValue={v.phone} />
      <Field
        label="Message"
        name="message"
        rows={5}
        maxLength={2000}
        placeholder="Product type, pack size, expected monthly volume…"
        className="sm:col-span-2"
        defaultValue={v.message}
      />

      {/* Honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div aria-live="polite" className="sm:col-span-2 empty:hidden">
        {state && !state.ok && (
          <p className="rounded-2xl bg-red-50 px-5 py-4 text-[15px] font-medium text-red-700">{state.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
