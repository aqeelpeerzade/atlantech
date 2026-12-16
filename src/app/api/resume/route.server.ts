import { NextResponse } from "next/server";
import { isMailConfigured, sendResumeMail } from "@/lib/mailer";
import { SITE_URL } from "@/lib/site";
import { cleanLine, cleanText } from "@/lib/validation";

/**
 * "Send your resume" popup on the careers page: e-mails the details with the CV attached through
 * the company SMTP server (ZeptoMail). Runs on Node hosting and `npm run dev`; a static export
 * (STATIC_EXPORT=true) leaves this route out because static files cannot send mail.
 */
export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;
const MIN_FILL_TIME_MS = 1000;
// Generous on purpose: a shared office IP (or a few people applying together) must not be blocked,
// and the ERP already rate-limits real applications on its side.
const RATE_LIMIT = { max: 20, windowMs: 10 * 60_000 };
const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function isTrustedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const site = new URL(SITE_URL);
  const allowed = new Set([site.origin, `${site.protocol}//www.${site.host}`, new URL(request.url).origin]);
  if (process.env.NODE_ENV !== "production") allowed.add("http://localhost:3000");
  return allowed.has(origin);
}

/** The file's first bytes: PDF starts with "%PDF", DOCX is a ZIP ("PK"), old DOC is an OLE file. */
function looksLikeDocument(ext: string, bytes: Buffer): boolean {
  if (ext === "pdf") return bytes.subarray(0, 4).toString("latin1") === "%PDF";
  if (ext === "docx") return bytes[0] === 0x50 && bytes[1] === 0x4b;
  return bytes.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]));
}

function fail(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function POST(request: Request) {
  if (!isMailConfigured()) return fail("The resume service is not configured.", 500);
  if (!isTrustedOrigin(request)) return fail("Forbidden.", 403);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail("Too many submissions. Please try again later.", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Invalid request.", 400);
  }

  const elapsed = Number(form.get("elapsed_ms"));
  if (form.get("botcheck") || !Number.isFinite(elapsed) || elapsed < MIN_FILL_TIME_MS) {
    // Pretend success so automated clients get no signal about why they were rejected.
    return NextResponse.json({ success: true });
  }

  const name = cleanLine(form.get("name")).slice(0, 100);
  const role = cleanLine(form.get("role")).slice(0, 120);
  const email = cleanLine(form.get("email")).slice(0, 254);
  const phone = cleanLine(form.get("phone")).slice(0, 32);
  // Job application fields sent by ApplyForm (empty for the resume popup).
  const job = cleanLine(form.get("job")).slice(0, 120);
  const coverLetter = cleanText(form.get("cover_letter")).slice(0, 2000);
  const resumeLink = cleanLine(form.get("resume_link")).slice(0, 500);
  if (name.length < 2 || role.length < 2) return fail("Please fill in your name and role.", 422);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.", 422);
  if (resumeLink && !/^https?:\/\//i.test(resumeLink)) return fail("Your LinkedIn / portfolio link must start with https://", 422);

  const cv = form.get("resume");
  if (!(cv instanceof File) || !cv.name || cv.size === 0) return fail("Please attach your resume.", 422);
  if (cv.size > MAX_BYTES) return fail("Your resume must be 5 MB or smaller.", 422);
  const ext = cv.name.split(".").pop()?.toLowerCase() ?? "";
  const contentType = TYPES[ext];
  if (!contentType) return fail("Your resume must be a PDF, DOC or DOCX file.", 422);
  const content = Buffer.from(await cv.arrayBuffer());
  if (!looksLikeDocument(ext, content)) return fail("Your resume must be a PDF, DOC or DOCX file.", 422);

  const safeName = name.replace(/[^A-Za-z0-9._-]+/g, "_") || "resume";
  // Job application fields, only when ApplyForm sent them.
  const extra: [string, string][] = [];
  if (job) extra.push(["Job", job]);
  if (resumeLink) extra.push(["LinkedIn / portfolio", resumeLink]);
  if (coverLetter) extra.push(["Cover letter", coverLetter]);
  try {
    await sendResumeMail({
      name,
      role,
      email: email || undefined,
      phone: phone || undefined,
      file: { filename: `Resume_${safeName}.${ext}`, content, contentType },
      ...(extra.length ? { extra } : {}),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resume delivery failed:", error instanceof Error ? error.message : error);
    return fail("We could not send your resume. Please try again later.", 502);
  }
}
