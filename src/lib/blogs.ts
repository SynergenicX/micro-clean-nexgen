import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Blog posts are plain JSON files in `content/blogs/`, one per post — see the
 * README in that folder. Publishing is "add a file and rebuild"; nothing here
 * needs editing for a new post, a new category or a new image.
 *
 * This module reads the filesystem, so it must only ever be imported from
 * server components. Every route that uses it is statically prerendered, which
 * means the reads happen once during `next build` and never at request time.
 */

const POSTS_DIR = join(process.cwd(), "content", "blogs");

/** Segments that belong to the router, so a post may not claim them as a slug. */
const RESERVED_SLUGS = new Set(["page"]);

const POSTS_PER_PAGE = 6;

/* Deliberately not `public/blogs/`: that would serve every cover image from
   under the /blogs route, where the filenames sit in the same namespace as the
   post slugs. */
const IMAGE_DIR = "/blog_images";

/** Public URL of a post's cover image. */
export function postImageSrc(post: Pick<BlogPost, "image">): string {
  return `${IMAGE_DIR}/${post.image}`;
}

export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  /** Taken from the filename unless the JSON overrides it. */
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  /** ISO `YYYY-MM-DD`. */
  publishedAt: string;
  readMinutes: number;
  category: string;
  /** Filename inside `public/blog_images/` — see `postImageSrc`. */
  image: string;
  imageAlt: string;
  featured: boolean;
  body: BlogBlock[];
};

/* -- Reading and validation ----------------------------------------------- */

function fail(file: string, problem: string): never {
  throw new Error(`content/blogs/${file}: ${problem}`);
}

function str(file: string, raw: Record<string, unknown>, key: string): string {
  const value = raw[key];
  if (typeof value !== "string" || value.trim() === "") {
    fail(file, `"${key}" is required and must be a non-empty string`);
  }
  return value;
}

function parseBlocks(file: string, raw: unknown): BlogBlock[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    fail(file, `"body" is required and must be a non-empty array of blocks`);
  }

  return raw.map((entry, i): BlogBlock => {
    const at = `body[${i}]`;
    if (typeof entry !== "object" || entry === null) {
      fail(file, `${at} must be an object`);
    }
    const block = entry as Record<string, unknown>;

    switch (block.type) {
      case "heading":
      case "paragraph": {
        const text = block.text;
        if (typeof text !== "string" || text.trim() === "") {
          fail(file, `${at} is a ${block.type} and needs a non-empty "text"`);
        }
        return { type: block.type, text };
      }
      case "list": {
        const items = block.items;
        if (
          !Array.isArray(items) ||
          items.length === 0 ||
          items.some((item) => typeof item !== "string")
        ) {
          fail(
            file,
            `${at} is a list and needs a non-empty "items" array of strings`,
          );
        }
        return { type: "list", items: items as string[] };
      }
      default:
        fail(
          file,
          `${at} has unknown type ${JSON.stringify(block.type)} — use heading, paragraph or list`,
        );
    }
  });
}

function parsePost(file: string, source: string): BlogPost {
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(source) as Record<string, unknown>;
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
      `slug "${slug}" is reserved by the /blogs/page/N routes — rename the file`,
    );
  }

  const publishedAt = str(file, raw, "publishedAt");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) {
    fail(
      file,
      `"publishedAt" must be an ISO date like 2026-06-04, not "${publishedAt}"`,
    );
  }

  const readMinutes = raw.readMinutes;
  if (
    typeof readMinutes !== "number" ||
    !Number.isFinite(readMinutes) ||
    readMinutes < 1
  ) {
    fail(file, `"readMinutes" must be a number of at least 1`);
  }

  return {
    slug,
    title: str(file, raw, "title"),
    excerpt: str(file, raw, "excerpt"),
    author: str(file, raw, "author"),
    publishedAt,
    readMinutes,
    category: str(file, raw, "category"),
    image: str(file, raw, "image"),
    imageAlt: str(file, raw, "imageAlt"),
    featured: raw.featured === true,
    body: parseBlocks(file, raw.body),
  };
}

/* Read once per process: `next build` renders every blog route, and there is no
   reason to re-read and re-validate the same files for each of them. */
let cache: BlogPost[] | null = null;

export function getAllPosts(): BlogPost[] {
  if (cache) return cache;

  const files = readdirSync(POSTS_DIR).filter((file) => file.endsWith(".json"));
  const posts = files.map((file) =>
    parsePost(file, readFileSync(join(POSTS_DIR, file), "utf8")),
  );

  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) {
      fail(
        `${post.slug}.json`,
        `slug "${post.slug}" is used by more than one file`,
      );
    }
    seen.add(post.slug);
  }

  // Newest first; ISO dates sort correctly as plain strings. Ties fall back to
  // the title so the order is stable rather than filesystem-dependent.
  posts.sort((a, b) =>
    a.publishedAt === b.publishedAt
      ? a.title.localeCompare(b.title)
      : b.publishedAt.localeCompare(a.publishedAt),
  );

  cache = posts;
  return posts;
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** The post shown in the Featured Article panel: the flagged one, else the newest. */
export function getFeaturedPost(): BlogPost | undefined {
  const posts = getAllPosts();
  return posts.find((post) => post.featured) ?? posts[0];
}

/** Everything the grid lists — the featured post already has a panel above it. */
function getListedPosts(): BlogPost[] {
  const featured = getFeaturedPost();
  return getAllPosts().filter((post) => post.slug !== featured?.slug);
}

export function getPageCount(): number {
  return Math.max(1, Math.ceil(getListedPosts().length / POSTS_PER_PAGE));
}

export function getPage(page: number): BlogPost[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return getListedPosts().slice(start, start + POSTS_PER_PAGE);
}

/* -- Presentation helpers -------------------------------------------------- */

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/* Both formats are assembled from the ISO parts rather than a Date: a build
   machine in another timezone cannot shift a date across midnight, and neither
   format depends on the runtime's locale data. */

/** `Jun 04, 2026` — the format on the grid cards. */
export function formatCardDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${MONTHS[Number(month) - 1]} ${day}, ${year}`;
}

/** `4 Jun 2026` — the byline format, on the featured panel and the article. */
export function formatByline(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

export type CategoryTone = "blue" | "green" | "violet" | "amber" | "teal";

const TONES: CategoryTone[] = ["blue", "green", "violet", "amber", "teal"];

/* Known categories get a deliberate colour. Anything else is hashed into the
   same palette, so a category invented in a new JSON file still renders in a
   sensible tone — and always the same one — with no code change. */
const CATEGORY_TONES: Record<string, CategoryTone> = {
  technology: "blue",
  sustainability: "green",
  data: "violet",
  operations: "amber",
  deployment: "teal",
};

export function categoryTone(category: string): CategoryTone {
  const known = CATEGORY_TONES[category.toLowerCase()];
  if (known) return known;

  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }
  return TONES[hash % TONES.length];
}
