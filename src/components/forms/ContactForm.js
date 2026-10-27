"use client";

import { useActionState } from "react";
import { submitContact } from "@/actions/contact";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, null);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-md">
      <input name="name" placeholder="Name" required maxLength={100} className="border rounded p-2" />
      <input name="email" type="email" placeholder="Email" required className="border rounded p-2" />
      <input name="phone" type="tel" placeholder="Phone (optional)" maxLength={20} className="border rounded p-2" />
      <textarea name="message" placeholder="Message" required rows={4} maxLength={2000} className="border rounded p-2" />

      {/* Honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button disabled={pending} className="bg-blue-700 text-white rounded p-2 disabled:opacity-50">
        {pending ? "Sending..." : "Send"}
      </button>

      {state && (
        <p className={state.ok ? "text-green-600" : "text-red-600"}>{state.message}</p>
      )}
    </form>
  );
}
