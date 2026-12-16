"use client";

import type { FieldSpec } from "@/lib/validation";
import type { LeadPayload } from "@/lib/submitLead";
import { sendApplication, type Job } from "@/lib/careers";
import { asset } from "@/lib/asset";
import FieldError from "@/components/forms/FieldError";
import HumanCheck from "@/components/forms/HumanCheck";
import PhoneField from "@/components/forms/PhoneField";
import { useLeadForm } from "@/components/forms/useLeadForm";
import formStyles from "@/components/ContactForm/ContactForm.module.css";
import styles from "./OpenRoles.module.css";

/**
 * Where the application is also e-mailed (with the CV attached) after the ERP accepts it:
 *  - `npm run dev` / Node hosting: src/app/api/resume/route.server.ts
 *  - static build (STATIC_EXPORT=true) on cPanel: public/api/resume.php
 * Set in next.config.ts.
 */
const RESUME_ENDPOINT = asset(process.env.NEXT_PUBLIC_RESUME_ENDPOINT || "/api/resume/");
const MAX_BYTES = 5 * 1024 * 1024;

const SCHEMA: Record<string, FieldSpec> = {
  applicant_name: { kind: "fullName", required: true },
  email: { kind: "email", required: true },
  cover_letter: { kind: "message", required: false },
};

const CV_TYPES = [".pdf", ".doc", ".docx"];

/**
 * E-mails the same application (fields + CV) to the careers inbox.
 * Resolves true when the mail was accepted, false when it failed (the ERP still has the application).
 */
async function emailApplication(job: Job, payload: LeadPayload, cv: File, link: string): Promise<boolean> {
  const body = new FormData();
  body.append("name", payload.applicant_name ?? "");
  body.append("role", job.title);
  body.append("job", job.id);
  if (payload.email) body.append("email", payload.email);
  if (payload.phone) body.append("phone", payload.phone);
  if (payload.cover_letter) body.append("cover_letter", payload.cover_letter);
  if (link) body.append("resume_link", link);
  body.append("botcheck", payload.botcheck ?? "");
  body.append("elapsed_ms", payload.elapsed_ms ?? "");
  body.append("resume", cv);

  try {
    const response = await fetch(RESUME_ENDPOINT, { method: "POST", body, headers: { Accept: "application/json" } });
    const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (!response.ok || !result?.success) {
      console.warn(`Application e-mail failed (${response.status}): ${result?.message ?? "unknown error"}`);
      return false;
    }
    return true;
  } catch (error) {
    console.warn("Application e-mail failed:", error instanceof Error ? error.message : error);
    return false;
  }
}

/** Application for one job; it becomes a Job Applicant (with the CV) in the ERP. */
export default function ApplyForm({ job }: { job: Job }) {
  async function send(payload: LeadPayload, form: HTMLFormElement): Promise<true | string> {
    const values = new FormData(form);
    const cv = values.get("resume");
    if (!(cv instanceof File) || !cv.name) return "Please attach your CV.";
    if (!CV_TYPES.some((ext) => cv.name.toLowerCase().endsWith(ext))) return "Your CV must be a PDF, DOC or DOCX file.";
    if (cv.size > MAX_BYTES) return "Your CV must be 5 MB or smaller.";
    const link = String(values.get("resume_link") ?? "").trim();
    if (link && !/^https?:\/\//i.test(link)) return "Your LinkedIn / portfolio link must start with https://";

    const body = new FormData();
    body.append("job", job.id);
    for (const key of ["applicant_name", "email", "cover_letter", "phone", "phone_country", "botcheck", "elapsed_ms"]) {
      if (payload[key]) body.append(key, payload[key]);
    }
    if (link) body.append("resume_link", link);
    body.append("resume", cv);
    // Old behaviour: the application only went to the ERP.
    // return sendApplication(body);
    // New behaviour: the ERP and the careers inbox are both required, so run them together — a failure
    // on one side (e.g. the ERP rate limit) must not stop the other from receiving the application.
    const [result, mailed] = await Promise.all([sendApplication(body), emailApplication(job, payload, cv, link)]);
    // The careers inbox has the application even when the ERP refused it, so do not show an error then.
    if (result !== true && mailed) return true;
    return result;
  }

  const form = useLeadForm({
    schema: SCHEMA,
    // India by default on job applications only; the other site forms keep the site-wide default.
    phone: { required: true, defaultCountry: "IN" },
    subject: () => `Job application: ${job.title}`,
    source: "Careers page",
    send,
  });
  const { status, fieldProps, errorProps } = form;

  if (status === "success") {
    return (
      <p className="form-status success" role="status">
        Thank you! Your application for {job.title} has reached our team. We&apos;ll contact you if your profile is a match.
      </p>
    );
  }

  return (
    <form className={formStyles.form} {...form.formProps}>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className={formStyles.cell}>
        <input type="text" name="applicant_name" placeholder="Full name" aria-label="Full name" autoComplete="name" maxLength={100} required {...fieldProps("applicant_name")} />
        <FieldError {...errorProps("applicant_name")} />
      </div>
      <div className={formStyles.row}>
        <div className={formStyles.cell}>
          <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" maxLength={254} required {...fieldProps("email")} />
          <FieldError {...errorProps("email")} />
        </div>
        <PhoneField value={form.phone} onChange={form.changePhone} onBlur={form.blurPhone} required {...errorProps("phone")} />
      </div>
      <div className={formStyles.cell}>
        <input type="url" name="resume_link" placeholder="LinkedIn or portfolio link (optional)" aria-label="LinkedIn or portfolio link" maxLength={500} />
      </div>
      <label className={styles.cvField}>
        <span>CV (PDF, DOC or DOCX)</span>
        <input type="file" name="resume" accept={CV_TYPES.join(",")} required />
      </label>
      <div className={formStyles.cell}>
        <textarea name="cover_letter" placeholder="Tell us why you're a good fit (optional)" aria-label="Cover letter" rows={4} maxLength={2000} {...fieldProps("cover_letter")} />
        <FieldError {...errorProps("cover_letter")} />
      </div>
      <HumanCheck checked={form.human} onChange={form.changeHuman} {...errorProps("human")} />
      <button type="submit" className={`btn btn-primary ${formStyles.submit}`} disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Submit Application"}
      </button>
      {status === "error" && (
        <p className="form-status error" role="alert">
          {form.serverError || "Something went wrong. Please email us at hello@atlantechglobal.com."}
        </p>
      )}
    </form>
  );
}
