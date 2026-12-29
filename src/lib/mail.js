import "server-only";
import nodemailer from "nodemailer";

// Strip line breaks so visitor text can never inject extra email headers
const oneLine = (text) => String(text).replace(/[\r\n]+/g, " ").trim();

// Emails the site owner when a visitor sends the contact form.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD; NOTIFY_EMAIL is optional (defaults to GMAIL_USER).
export async function sendEnquiryEmail({ name, firm, email, phone, message }) {
  const user = process.env.GMAIL_USER;
  // Google shows app passwords in groups of four with spaces; the spaces aren't part of the password
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) {
    console.warn("Enquiry email skipped: GMAIL_USER or GMAIL_APP_PASSWORD is not set");
    return;
  }

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

  await transporter.sendMail({
    from: `"Tropicare website" <${user}>`,
    to: process.env.NOTIFY_EMAIL || user,
    // Replying to this email goes straight to the visitor
    replyTo: oneLine(email),
    subject: `New enquiry from ${oneLine(firm)} (${oneLine(name)})`,
    text: [
      "You have a new enquiry from the Tropicare website.",
      "",
      `Name:  ${oneLine(name)}`,
      `Firm:  ${oneLine(firm)}`,
      `Email: ${oneLine(email)}`,
      `Phone: ${phone ? oneLine(phone) : "(not given)"}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });
}
