"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { FieldSpec } from "@/lib/validation";
import type { LeadPayload } from "@/lib/submitLead";
import { asset } from "@/lib/asset";
import FieldError from "@/components/forms/FieldError";
import HumanCheck from "@/components/forms/HumanCheck";
// import PhoneField from "@/components/forms/PhoneField"; // phone field is switched off for now
import { useLeadForm } from "@/components/forms/useLeadForm";
import formStyles from "@/components/ContactForm/ContactForm.module.css";
import styles from "./ResumePopup.module.css";

/**
 * Where the popup sends the resume; both e-mail it with the CV attached through ZeptoMail SMTP:
 *  - `npm run dev` / Node hosting: src/app/api/resume/route.server.ts
 *  - static build (STATIC_EXPORT=true) on cPanel: public/api/resume.php
 * Set in next.config.ts.
 */
const ENDPOINT = asset(process.env.NEXT_PUBLIC_RESUME_ENDPOINT || "/api/resume/");
const CAREERS_EMAIL = "hello@atlantechglobal.com";
const CV_TYPES = [".pdf", ".doc", ".docx"];
const MAX_BYTES = 5 * 1024 * 1024;

const SCHEMA: Record<string, FieldSpec> = {
  name: { kind: "fullName", required: true },
  // Email field is switched off for now; to bring it back, uncomment this line and the field below.
  // email: { kind: "email", required: true },
};

function ResumeForm() {
  const [fileName, setFileName] = useState("");

  async function send(payload: LeadPayload, form: HTMLFormElement): Promise<true | string> {
    const values = new FormData(form);
    const role = String(values.get("role") ?? "").trim();
    if (role.length < 2) return "Please enter the designation or role you are applying for.";
    const cv = values.get("resume");
    if (!(cv instanceof File) || !cv.name) return "Please attach your resume.";
    if (!CV_TYPES.some((ext) => cv.name.toLowerCase().endsWith(ext))) return "Your resume must be a PDF, DOC or DOCX file.";
    if (cv.size > MAX_BYTES) return "Your resume must be 5 MB or smaller.";

    const body = new FormData();
    body.append("name", payload.name);
    body.append("role", role);
    // Email and phone are switched off for now (see the fields below).
    // body.append("email", payload.email);
    // body.append("phone", payload.phone ?? "");
    body.append("botcheck", payload.botcheck ?? "");
    body.append("elapsed_ms", payload.elapsed_ms ?? "");
    body.append("resume", cv);

    try {
      const response = await fetch(ENDPOINT, { method: "POST", body, headers: { Accept: "application/json" } });
      const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (response.ok && result?.success) return true;
      return result?.message || `We could not send your resume. Please email it to ${CAREERS_EMAIL}.`;
    } catch {
      return `We could not send your resume. Please email it to ${CAREERS_EMAIL}.`;
    }
  }

  const form = useLeadForm({
    schema: SCHEMA,
    // Phone field is switched off for now; to bring it back, uncomment this line and the field below.
    // phone: { required: true, defaultCountry: "IN" },
    subject: () => "Resume submission",
    source: "Careers page",
    send,
  });
  const { status, fieldProps, errorProps } = form;

  if (status === "success") {
    return (
      <p className="form-status success" role="status">
        Thank you! Your resume has reached our team. We&apos;ll contact you if your profile is a match.
      </p>
    );
  }

  return (
    <form className={formStyles.form} {...form.formProps}>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className={formStyles.cell}>
        <input type="text" name="name" placeholder="Full name" aria-label="Full name" autoComplete="name" maxLength={100} required {...fieldProps("name")} />
        <FieldError {...errorProps("name")} />
      </div>
      <div className={formStyles.cell}>
        <input type="text" name="role" placeholder="Designation / role (e.g. Frontend Developer)" aria-label="Designation or role" maxLength={120} required />
      </div>
      {/* Email and phone are switched off for now. To bring them back, uncomment this block,
          the "email" line in SCHEMA, the "phone" option in useLeadForm and the two body.append lines.
      <div className={formStyles.row}>
        <div className={formStyles.cell}>
          <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" maxLength={254} required {...fieldProps("email")} />
          <FieldError {...errorProps("email")} />
        </div>
        <PhoneField value={form.phone} onChange={form.changePhone} onBlur={form.blurPhone} required {...errorProps("phone")} />
      </div>
      */}
      {/* Upload box: the real file input covers the whole box (invisible), so click and drag & drop both work. */}
      <label className={`${styles.upload} ${fileName ? styles.uploadDone : ""}`}>
        <input
          type="file"
          name="resume"
          accept={CV_TYPES.join(",")}
          required
          className={styles.uploadInput}
          onChange={(event) => setFileName(event.currentTarget.files?.[0]?.name ?? "")}
        />
        <span className={styles.uploadIcon} aria-hidden="true">
          {fileName ? (
            <svg viewBox="0 0 24 24">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M9 14l2 2 4-4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24">
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
            </svg>
          )}
        </span>
        <span className={styles.uploadText}>
          {fileName ? (
            <>
              <b className={styles.fileName}>{fileName}</b>
              <small>Click to choose a different file</small>
            </>
          ) : (
            <>
              <b>Click to upload or drag your resume here</b>
              <small>PDF, DOC or DOCX, up to 5 MB</small>
            </>
          )}
        </span>
      </label>
      <HumanCheck checked={form.human} onChange={form.changeHuman} {...errorProps("human")} />
      <button type="submit" className={`btn btn-primary ${formStyles.submit}`} disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Resume"}
      </button>
      {status === "error" && (
        <p className="form-status error" role="alert">
          {form.serverError || `Something went wrong. Please email your resume to ${CAREERS_EMAIL}.`}
        </p>
      )}
    </form>
  );
}

/**
 * "Send your resume" button: opens a popup with name, role, email, phone and CV upload,
 * instead of opening the visitor's e-mail app.
 */
export default function SendResumeButton({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setRound((r) => r + 1); // a fresh, empty form every time it opens
          setOpen(true);
        }}
      >
        {children}
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close(); // click on the dark backdrop
        }}
        aria-labelledby="resume-title"
      >
        {open && (
          <div className={styles.body}>
            <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close">
              ×
            </button>
            <h3 id="resume-title" className={styles.title}>
              Send your resume
            </h3>
            <p className={styles.sub}>Tell us who you are and the role you&apos;re looking for. We&apos;ll be in touch if there&apos;s a match.</p>
            <ResumeForm key={round} />
          </div>
        )}
      </dialog>
    </>
  );
}
