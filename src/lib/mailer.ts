import nodemailer from "nodemailer";

/**
 * SMTP settings come from environment variables (Hostinger: hPanel > your web app > Environment variables;
 * Vercel: Project > Settings > Environment Variables). Defaults match Hostinger Email.
 *   SMTP_USER     full mailbox address, e.g. contact@americanwebsiteco.com (required). Also used as the From
 *                 address, because Hostinger rejects mail whose From differs from the signed-in mailbox.
 *   SMTP_PASS     that mailbox's password (required)
 *   SMTP_HOST     default smtp.hostinger.com
 *   SMTP_PORT     default 465 (SSL). Use 587 for STARTTLS. Port 25 is blocked on Hostinger web hosting.
 *   ENQUIRY_TO    where enquiries are delivered, default SMTP_USER (comma-separate several)
 */
export function smtpConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function createTransport() {
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! },
    // Fail fast so a form submit never hangs on a slow or blocked mail server.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

export async function sendMail(opts: { subject: string; text: string; html: string; replyTo?: string }) {
  const user = process.env.SMTP_USER!;
  await createTransport().sendMail({
    from: { name: "American Website Co website", address: user },
    to: process.env.ENQUIRY_TO || user,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}
