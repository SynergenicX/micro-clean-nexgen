import { getOpenJobs } from "@/lib/careers";
import {
  type ApplicationResult,
  CV_MAX_BYTES,
  type FieldErrors,
  GENERAL_APPLICATION,
  validateApplication,
  validateCv,
} from "@/lib/submit-application";
import { deliverApplication } from "./deliver";

/**
 * POST /careers/apply — receives the application form (multipart).
 *
 * A route handler rather than a Server Action because Server Actions cap the
 * request body at 1 MB by default and a CV may be up to 5 MB.
 */

const json = (body: ApplicationResult, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/* Best-effort per-instance rate limit: 5 submissions / 10 min / IP. Enough to
   blunt a naive script; put a real limiter (edge/WAF) in front for scale. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

/** Checks the file's first bytes, not just its name — a renamed .exe fails. */
function signatureMatches(bytes: Uint8Array, name: string) {
  const ext = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  const starts = (...sig: number[]) => sig.every((b, i) => bytes[i] === b);
  if (ext === "pdf") return starts(0x25, 0x50, 0x44, 0x46); // %PDF
  if (ext === "docx") return starts(0x50, 0x4b, 0x03, 0x04); // ZIP container
  if (ext === "doc") return starts(0xd0, 0xcf, 0x11, 0xe0); // OLE2
  return false;
}

export async function POST(request: Request) {
  // Same-origin only: browsers always send Origin on a cross-site POST.
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json({ ok: false, message: "Forbidden." }, 403);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  if (rateLimited(ip)) {
    return json(
      {
        ok: false,
        message:
          "Too many submissions. Please wait a few minutes and try again.",
      },
      429,
    );
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > CV_MAX_BYTES + 512 * 1024) {
    return json(
      {
        ok: false,
        message: "Your CV must be 5 MB or smaller.",
        fieldErrors: { cv: "Your CV must be 5 MB or smaller." },
      },
      413,
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(
      {
        ok: false,
        message: "We couldn't read that submission. Please try again.",
      },
      400,
    );
  }

  // Honeypot: real people never see or fill this field.
  if (String(form.get("company_website") ?? "").trim() !== "") {
    return json({
      ok: true,
      message: "Thank you — your application has been received.",
    });
  }

  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const values = {
    position: text("position"),
    fullName: text("fullName"),
    email: text("email"),
    phone: text("phone"),
    country: text("country"),
    profileUrl: text("profileUrl"),
    experience: text("experience"),
    currentRole: text("currentRole"),
    whyJoin: text("whyJoin"),
  };

  const openJobs = getOpenJobs();
  const fieldErrors: FieldErrors = validateApplication(
    values,
    openJobs.map((job) => job.slug),
  );

  const cv = form.get("cv");
  const file = cv instanceof File ? cv : null;
  const cvError = validateCv(file);
  let bytes: ArrayBuffer | null = null;
  if (cvError) fieldErrors.cv = cvError;
  else if (file) {
    bytes = await file.arrayBuffer();
    if (!signatureMatches(new Uint8Array(bytes.slice(0, 8)), file.name)) {
      fieldErrors.cv =
        "That file doesn't look like a valid PDF, DOC or DOCX document.";
    }
  }

  if (Object.keys(fieldErrors).length > 0 || !file || !bytes) {
    return json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      422,
    );
  }

  const positionTitle =
    values.position === GENERAL_APPLICATION
      ? "General application"
      : (openJobs.find((job) => job.slug === values.position)?.title ??
        values.position);

  const delivered = await deliverApplication({
    ...values,
    positionTitle,
    cv: { name: file.name, type: file.type, size: file.size, bytes },
  });

  if (!delivered) {
    return json(
      {
        ok: false,
        message:
          "Online applications aren't connected yet. Please email your CV to info@microcleannexgen.com — we're setting this up.",
      },
      503,
    );
  }

  return json({
    ok: true,
    message: "Thank you — your application has been received.",
  });
}
