"use server";

import { sendEnquiryEmail } from "@/lib/mail";
import { getDb } from "@/lib/mongodb";

const SUCCESS = "Thanks, we've received your enquiry. Our team will get back to you soon.";

export async function submitContact(prevState, formData) {
  // Honeypot: hidden field only bots fill in
  if (formData.get("website")) {
    return { ok: true, message: SUCCESS };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    firm: String(formData.get("firm") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  // Errors send the values back so the form can refill what the visitor typed
  const fail = (message) => ({ ok: false, message, values });

  if (!values.name || !values.firm || !values.email || !values.message) {
    return fail("Please fill in your name, firm name, email and message.");
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    return fail("Please enter a valid email address, like name@company.com.");
  }
  if (values.name.length > 100 || values.firm.length > 150 || values.phone.length > 20 || values.message.length > 2000) {
    return fail("Some fields are too long. Please shorten them and send again.");
  }

  try {
    const db = await getDb();
    await db.collection("contact_submissions").insertOne({
      name: values.name,
      firmName: values.firm,
      email: values.email,
      phone: values.phone || null,
      message: values.message,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Contact insert failed:", error.message);
    return fail("Your enquiry couldn't be sent. Please try again in a minute.");
  }

  // The enquiry is already saved, so a failed alert email must not make the visitor see an error
  try {
    await sendEnquiryEmail(values);
  } catch (error) {
    console.error("Enquiry email failed:", error.message);
  }

  // sent: true marks a real, saved enquiry; the honeypot reply above has no sent flag, so bots never count as conversions
  return { ok: true, sent: true, message: SUCCESS };
}
