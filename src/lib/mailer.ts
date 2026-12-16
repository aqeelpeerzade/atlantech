import "server-only";
import nodemailer from "nodemailer";
import { getSiteSettings } from "./cms/server";

export type LeadMail = {
  subject: string;
  name: string;
  email: string;
  fields: Record<string, string>;
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LABELS: Record<string, string> = {
  phone: "Phone",
  company: "Company",
  interest: "Area of interest",
  preferred_time: "Preferred time",
  source: "Submitted from",
  message: "Message",
};

/** True when every SMTP setting needed to send mail is present. */
export function isMailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function createTransport() {
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

/**
 * Sender address. ZeptoMail's SMTP username ("emailapikey") is not an e-mail address,
 * so SMTP_FROM names a real sender on the verified domain, e.g. no-reply@atlantechglobal.com.
 */
function sender(): string {
  return `"Atlantech Global Website" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`;
}

function table(rows: string[][]) {
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>`;
  return { text, html };
}

/** Emails a lead to the sales inbox through the company SMTP server. */
export async function sendLeadMail({ subject, name, email, fields }: LeadMail): Promise<void> {
  const rows = [["Name", name], ["Email", email], ...Object.entries(fields).map(([key, value]) => [LABELS[key] ?? key, value])];
  const settings = await getSiteSettings();
  await createTransport().sendMail({
    from: sender(),
    to: process.env.MAIL_TO || settings.email?.trim() || "hello@atlantechglobal.com",
    replyTo: { name, address: email },
    subject,
    ...table(rows),
  });
}

export type ResumeMail = {
  name: string;
  role: string;
  /** Optional: the careers popup has email and phone switched off for now. */
  email?: string;
  phone?: string;
  file: { filename: string; content: Buffer; contentType: string };
  /** Optional extra rows (e.g. job application fields) shown in the e-mail body. */
  extra?: [string, string][];
};

/** Emails a resume from the careers page, with the CV attached, to the careers inbox. */
export async function sendResumeMail({ name, role, email, phone, file, extra }: ResumeMail): Promise<void> {
  const rows = [["Name", name], ["Designation / role", role]];
  if (email) rows.push(["Email", email]);
  if (phone) rows.push(["Phone", phone]);
  // Job application fields (job, cover letter, link) — empty for the resume popup.
  if (extra) rows.push(...extra);
  rows.push(["Submitted from", "Careers page"]);
  // Named in the body too, so the CV is easy to spot (and to ask for) when a mail client hides attachments.
  rows.push(["CV attached", file.filename]);

  const { text, html } = table(rows);
  const note =
    "The candidate's CV is attached to this e-mail. If you cannot see the attachment, reply to this mail and we will resend it.";

  await createTransport().sendMail({
    from: sender(),
    to: process.env.CAREERS_MAIL_TO || process.env.MAIL_TO || "hr-notifications@atlantechglobal.com",
    ...(email ? { replyTo: { name, address: email } } : {}),
    subject: `Resume: ${name} (${role})`,
    // Plain text first: some clients (Outlook, Zoho) drop attachments from HTML-only mails.
    text: `${text}\n\n${note}`,
    html: `${html}<p style="font-family:Arial,sans-serif;font-size:13px;color:#555">${escapeHtml(note)}</p>`,
    attachments: [
      {
        filename: file.filename,
        content: file.content,
        contentType: file.contentType,
        // Keep it a downloadable file instead of letting the client preview/inline it.
        contentDisposition: "attachment",
      },
    ],
  });
}
