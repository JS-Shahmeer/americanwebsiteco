import nodemailer from "nodemailer";

/**
 * SMTP settings come from environment variables (set them in Vercel > Project > Settings > Environment Variables).
 * Defaults match Hostinger Email: smtp.hostinger.com, port 465, SSL.
 *   SMTP_USER     full mailbox address, e.g. contact@americanwebsiteco.com (required)
 *   SMTP_PASS     that mailbox's password (required)
 *   SMTP_HOST     default smtp.hostinger.com
 *   SMTP_PORT     default 465 (use 587 for STARTTLS)
 *   ENQUIRY_TO    where enquiries are delivered, default SMTP_USER (comma-separate several)
 */
export function smtpConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendMail(opts: { subject: string; text: string; html: string; replyTo?: string }) {
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER!;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass: process.env.SMTP_PASS! },
  });
  await transport.sendMail({
    from: { name: "American Website Co website", address: user },
    to: process.env.ENQUIRY_TO || user,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}
