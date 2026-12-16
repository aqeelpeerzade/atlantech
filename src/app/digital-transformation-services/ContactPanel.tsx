"use client";

import { FormEvent, useId, useState } from "react";
import { submitLead } from "@/lib/submitLead";
import { DEFAULT_COUNTRY } from "@/lib/phoneDefaults";
import HumanCheck from "@/components/forms/HumanCheck";
import PhoneField, { type PhoneValue } from "@/components/forms/PhoneField";
import styles from "./contact.module.css";

type Mode = "send" | "schedule";
type Status = "idle" | "loading" | "success" | "error";

const EMPTY_PHONE: PhoneValue = { iso: DEFAULT_COUNTRY, national: "" };

export default function ContactPanel({ source }: { source: string }) {
  const [mode, setMode] = useState<Mode>("send");
  const [status, setStatus] = useState<Status>("idle");
  const [phone, setPhone] = useState<PhoneValue>(EMPTY_PHONE);
  const [human, setHuman] = useState(false);
  const [humanError, setHumanError] = useState(false);
  const [captchaKey, setCaptchaKey] = useState(0);
  const phoneId = useId();
  const humanId = useId();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!human) {
      setHumanError(true);
      return;
    }
    setHumanError(false);
    setStatus("loading");

    const data = new FormData(form);
    if (phone.national) {
      const lib = await import("@/lib/phone");
      const dial = lib.getCountryList().find((c) => c.iso === phone.iso)?.dial ?? "";
      data.set("phone", `${dial} ${phone.national}`.trim());
    }
    const subject = mode === "send" ? "Consultation request" : "Call request";
    const ok = await submitLead(data, `${subject} — ${source}`);
    setStatus(ok ? "success" : "error");
    if (ok) {
      form.reset();
      setPhone(EMPTY_PHONE);
      setHuman(false);
      setCaptchaKey((k) => k + 1); // new captcha for the next request
    }
  }

  return (
    <div className={styles.contactRight}>
      <div className={styles.formToggle}>
        <button type="button" aria-pressed={mode === "send"} onClick={() => setMode("send")}>
          Send Request
        </button>
        <button type="button" aria-pressed={mode === "schedule"} onClick={() => setMode("schedule")}>
          Schedule Call
        </button>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        method="POST"
      >
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
        <div className={styles.fieldRow}>
          <label className={styles.field}>
            First Name
            <input type="text" name="first_name" placeholder="Sarah" autoComplete="given-name" required />
          </label>
          <label className={styles.field}>
            Last Name
            <input type="text" name="last_name" placeholder="Jenkins" autoComplete="family-name" required />
          </label>
        </div>
        <label className={styles.field}>
          Work Email
          <input type="email" name="email" placeholder="sarah.jenkins@enterprise.com" autoComplete="email" required />
        </label>

        <PhoneField id={phoneId} value={phone} onChange={setPhone} onBlur={() => { }} />
        <label className={styles.field}>
          Company Name
          <input type="text" name="company" placeholder="Global Logistics Corp" autoComplete="organization" required />
        </label>
        {mode === "schedule" && (
          <label className={styles.field}>
            Preferred Date &amp; Time
            <input type="datetime-local" name="preferred_time" required />
          </label>
        )}
        <label className={styles.field}>
          How Can We Help?
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us about your transformation goals, legacy systems, or the processes you want to modernize..."
          />
        </label>
        <HumanCheck
          key={captchaKey}
          id={humanId}
          checked={human}
          onChange={(v) => {
            setHuman(v);
            if (v) setHumanError(false);
          }}
          message={humanError ? "Please complete the security verification." : undefined}
        />

        <button type="submit" className={styles.submitBtn} disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : mode === "send" ? "Request consultation" : "Schedule call"}
        </button>
        {status === "success" && (
          <p className="form-status success" role="status">
            Thanks! Our team will reach out within 2 hours.
          </p>
        )}
        {status === "error" && (
          <p className="form-status error" role="alert">
            Something went wrong. Please email us at hello@atlantechglobal.com.
          </p>
        )}
      </form>
    </div>
  );
}
