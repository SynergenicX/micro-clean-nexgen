import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Job openings are plain JSON files in `content/careers/`, one per role — see
 * the README in that folder. Opening a role is "add a file and rebuild";
 * closing one is setting `"status": "closed"` (or deleting the file).
 *
 * Reads the filesystem, so import it from server components only. Every route
 * that uses it is statically prerendered: the reads happen once at build time.
 */

const JOBS_DIR = join(process.cwd(), "content", "careers");

/** Static segments under /careers, so a job may not claim them as a slug. */
const RESERVED_SLUGS = new Set(["apply"]);

export type JobStatus = "open" | "closed";

export type JobResponsibility = { title: string; text: string };

export type Job = {
  /** Taken from the filename unless the JSON overrides it. */
  slug: string;
  title: string;
  /** Eyebrow on the listing card and detail header, e.g. "Leadership & Engineering". */
  category: string;
  status: JobStatus;
  /** Optional manual sort position (lower first); then newest first. */
  order?: number;
  /** ISO `YYYY-MM-DD`. Drives the "posted … ago" badge and JobPosting JSON-LD. */
  postedAt: string;
  /** ISO `YYYY-MM-DD`; optional closing date for JSON-LD. */
  validThrough?: string;
  /** Listing tags, e.g. "On-Site". */
  workplace: string;
  /** Listing tag + JSON-LD employment type, e.g. "Full-time". */
  employmentType: string;
  /** One-paragraph listing summary. */
  summary: string;
  focusAreas: string[];
  idealProfile: string;

  /* -- Detail page (every field below is optional) ------------------------ */
  location?: string;
  roleType?: string;
  salary?: string;
  workArrangement?: string;
  aboutHeading?: string;
  about?: string[];
  responsibilities?: JobResponsibility[];
  requirements?: string[];
  advantages?: string[];
  whyJoin?: string;
  /** Shown under "Why Join" as "Employment terms: …". */
  employmentTerms?: string;
};

/* -- Reading and validation ----------------------------------------------- */

function fail(file: string, problem: string): never {
  throw new Error(`content/careers/${file}: ${problem}`);
}

type Raw = Record<string, unknown>;

function str(file: string, raw: Raw, key: string): string {
  const value = raw[key];
  if (typeof value !== "string" || value.trim() === "") {
    fail(file, `"${key}" is required and must be a non-empty string`);
  }
  return value.trim();
}

function optStr(file: string, raw: Raw, key: string): string | undefined {
  const value = raw[key];
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string") fail(file, `"${key}" must be a string`);
  return value.trim();
}

function strList(file: string, raw: Raw, key: string, required: boolean) {
  const value = raw[key];
  if (value === undefined && !required) return undefined;
  if (
    !Array.isArray(value) ||
    (required && value.length === 0) ||
    value.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    fail(
      file,
      `"${key}" must be ${required ? "a non-empty" : "an"} array of strings`,
    );
  }
  return (value as string[]).map((item) => item.trim());
}

function isoDate(file: string, key: string, value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
    fail(file, `"${key}" must be an ISO date like 2026-11-29, not "${value}"`);
  }
  return value;
}

function parseJob(file: string, source: string): Job {
  let raw: Raw;
  try {
    raw = JSON.parse(source) as Raw;
  } catch (error) {
    fail(file, `is not valid JSON — ${(error as Error).message}`);
  }

  const slug =
    typeof raw.slug === "string" ? raw.slug : file.replace(/\.json$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail(
      file,
      `slug "${slug}" must be lowercase words separated by single hyphens`,
    );
  }
  if (RESERVED_SLUGS.has(slug)) {
    fail(
      file,
      `slug "${slug}" is reserved by a /careers route — rename the file`,
    );
  }

  const status = raw.status ?? "open";
  if (status !== "open" && status !== "closed") {
    fail(file, `"status" must be "open" or "closed"`);
  }

  const responsibilities = raw.responsibilities;
  if (
    responsibilities !== undefined &&
    (!Array.isArray(responsibilities) ||
      responsibilities.some(
        (r) =>
          typeof r !== "object" ||
          r === null ||
          typeof (r as Raw).title !== "string" ||
          typeof (r as Raw).text !== "string",
      ))
  ) {
    fail(
      file,
      `"responsibilities" must be an array of { "title", "text" } objects`,
    );
  }

  const order = raw.order;
  if (
    order !== undefined &&
    (typeof order !== "number" || !Number.isFinite(order))
  ) {
    fail(file, `"order" must be a number`);
  }

  const validThrough = optStr(file, raw, "validThrough");

  return {
    slug,
    title: str(file, raw, "title"),
    category: str(file, raw, "category"),
    status,
    order: order as number | undefined,
    postedAt: isoDate(file, "postedAt", str(file, raw, "postedAt")),
    validThrough: validThrough && isoDate(file, "validThrough", validThrough),
    workplace: str(file, raw, "workplace"),
    employmentType: str(file, raw, "employmentType"),
    summary: str(file, raw, "summary"),
    focusAreas: strList(file, raw, "focusAreas", true)!,
    idealProfile: str(file, raw, "idealProfile"),
    location: optStr(file, raw, "location"),
    roleType: optStr(file, raw, "roleType"),
    salary: optStr(file, raw, "salary"),
    workArrangement: optStr(file, raw, "workArrangement"),
    aboutHeading: optStr(file, raw, "aboutHeading"),
    about: strList(file, raw, "about", false),
    responsibilities: responsibilities as JobResponsibility[] | undefined,
    requirements: strList(file, raw, "requirements", false),
    advantages: strList(file, raw, "advantages", false),
    whyJoin: optStr(file, raw, "whyJoin"),
    employmentTerms: optStr(file, raw, "employmentTerms"),
  };
}

/* -- Queries --------------------------------------------------------------- */

let cache: Job[] | null = null;

/** Every job file, by `order` then newest first. Throws at build time on any invalid file. */
function getAllJobs(): Job[] {
  if (cache) return cache;
  let files: string[] = [];
  try {
    files = readdirSync(JOBS_DIR).filter((f) => f.endsWith(".json"));
  } catch {
    files = [];
  }
  const jobs = files.map((file) =>
    parseJob(file, readFileSync(join(JOBS_DIR, file), "utf8")),
  );
  const seen = new Set<string>();
  for (const job of jobs) {
    if (seen.has(job.slug))
      throw new Error(`content/careers: duplicate slug "${job.slug}"`);
    seen.add(job.slug);
  }
  cache = jobs.sort(
    (a, b) =>
      (a.order ?? Number.MAX_SAFE_INTEGER) -
        (b.order ?? Number.MAX_SAFE_INTEGER) ||
      b.postedAt.localeCompare(a.postedAt) ||
      a.title.localeCompare(b.title),
  );
  return cache;
}

/** Roles currently accepting applications. */
export function getOpenJobs(): Job[] {
  return getAllJobs().filter((job) => job.status === "open");
}

export function getJob(slug: string): Job | undefined {
  return getAllJobs().find((job) => job.slug === slug);
}

/** Maps the free-text employment type onto schema.org's enumeration. */
export function schemaEmploymentType(type: string): string {
  const t = type.toLowerCase();
  if (t.includes("part")) return "PART_TIME";
  if (t.includes("contract")) return "CONTRACTOR";
  if (t.includes("intern")) return "INTERN";
  if (t.includes("temp")) return "TEMPORARY";
  return "FULL_TIME";
}

/** The subset of a job the client-side listing and apply form need. */
export type JobSummary = Pick<
  Job,
  | "slug"
  | "title"
  | "category"
  | "status"
  | "workplace"
  | "employmentType"
  | "summary"
  | "focusAreas"
  | "idealProfile"
>;

export function toSummary(job: Job): JobSummary {
  const {
    slug,
    title,
    category,
    status,
    workplace,
    employmentType,
    summary,
    focusAreas,
    idealProfile,
  } = job;
  return {
    slug,
    title,
    category,
    status,
    workplace,
    employmentType,
    summary,
    focusAreas,
    idealProfile,
  };
}
