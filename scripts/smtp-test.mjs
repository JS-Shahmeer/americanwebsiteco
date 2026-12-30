// Checks the SMTP settings and sends one test email to ENQUIRY_TO (or SMTP_USER).
// Usage: npm run smtp:test   (reads .env.local / .env if present, otherwise the process environment)
import nodemailer from "nodemailer";

for (const f of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(f);
  } catch {}
}

const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.hostinger.com", SMTP_PORT = "465", ENQUIRY_TO } = process.env;
if (!SMTP_USER || !SMTP_PASS) {
  console.error("SMTP_USER and SMTP_PASS must be set.");
  process.exit(1);
}
const port = Number(SMTP_PORT);
const transport = nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  requireTLS: port === 587,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 20_000,
});

try {
  await transport.verify();
  console.log(`Connected and signed in to ${SMTP_HOST}:${port} as ${SMTP_USER}.`);
  const to = ENQUIRY_TO || SMTP_USER;
  const info = await transport.sendMail({
    from: { name: "American Website Co website", address: SMTP_USER },
    to,
    subject: "SMTP test from americanwebsiteco.com",
    text: "If you can read this, the website's contact forms can send email.",
  });
  console.log(`Test email sent to ${to} (${info.messageId}).`);
} catch (err) {
  console.error(`SMTP test failed: ${err.code ?? ""} ${err.message}`);
  process.exit(1);
}
