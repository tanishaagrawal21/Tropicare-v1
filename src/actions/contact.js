"use server";

import { supabase } from "@/lib/supabase";

export async function submitContact(prevState, formData) {
  // Honeypot: hidden field only bots fill in
  if (formData.get("website")) {
    return { ok: true, message: "Thanks! We'll get back to you soon." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, message: "Please fill in your name, email and message." };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (name.length > 100 || phone.length > 20 || message.length > 2000) {
    return { ok: false, message: "Some fields are too long." };
  }

  const { error } = await supabase
    .from("contact_submissions")
    .insert({ name, email, phone: phone || null, message });

  if (error) {
    console.error("Contact insert failed:", error.message);
    return { ok: false, message: "Something went wrong. Please try again." };
  }

  return { ok: true, message: "Thanks! We'll get back to you soon." };
}
