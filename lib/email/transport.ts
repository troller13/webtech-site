import nodemailer from "nodemailer";

let cachedTransporter: ReturnType<typeof nodemailer.createTransport> | null = null;

/**
 * Reused across requests (Nodemailer pools connections internally), so we
 * don't renegotiate an SMTP/TLS handshake on every form submission.
 */
export function getMailTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error("missing_smtp_config");
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  return cachedTransporter;
}

export function getMailFrom(): string {
  return process.env.SMTP_FROM || process.env.SMTP_USER || "";
}

export function getContactRecipient(): string {
  return process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || "";
}
