# Publishing a blog post

One JSON file in this folder is one published article. Nothing else needs
editing — no code, no index, no route list.

1. Drop the cover image into `public/blog_images/` as a **16:9 `.webp`**.
2. Copy any file here, rename it, and fill it in.
3. Rebuild and deploy (`pnpm build`). The article page, its card on `/blogs`
   and the pagination all follow from the file.

**The filename is the URL.** `smarter-steam-in-hospitals.json` publishes at
`/blogs/smarter-steam-in-hospitals`, so name it in lowercase words separated by
single hyphens. (`page` is reserved — it belongs to `/blogs/page/2`.)

## Fields

| Field         | Required | Notes                                                        |
| ------------- | -------- | ------------------------------------------------------------ |
| `title`       | yes      | Shown on the card and as the article's H1.                    |
| `excerpt`     | yes      | 1–2 sentences. Used on the card and as the meta description.  |
| `author`      | yes      | Appears on the card image and in the byline.                  |
| `publishedAt` | yes      | ISO `YYYY-MM-DD`. Sorts the list — newest first.              |
| `readMinutes` | yes      | A whole number, at least 1.                                   |
| `category`    | yes      | Free text. Colours the chip — see below.                      |
| `image`       | yes      | Filename only, e.g. `sample_blog_image.webp`.                 |
| `imageAlt`    | yes      | Describes the picture for screen readers and when it fails.   |
| `featured`    | no       | `true` puts it in the Featured Article panel.                 |
| `body`        | yes      | The article itself — blocks, below.                           |

Exactly one post should carry `"featured": true`. If none does, the newest post
is featured automatically; if several do, the newest of them wins. The featured
post is not repeated in the grid underneath.

## Body blocks

```json
"body": [
  { "type": "heading",   "text": "Why the data layer matters" },
  { "type": "paragraph", "text": "First line.\nSecond line, forced onto its own line." },
  { "type": "list",      "items": ["Point one", "Point two"] }
]
```

- **heading** — the small bold sub-heading.
- **paragraph** — body copy. A `\n` inside the text becomes a line break; leave
  it out and the text wraps normally. Use separate paragraph blocks for
  separate paragraphs.
- **list** — a bulleted list.

Text is rendered as text, never as HTML, so `<b>` in a post file shows up as
the characters `<b>` rather than turning anything bold.

## Categories

The chip colour follows the category name — `Technology`, `Sustainability`,
`Data`, `Operations` and `Deployment` have assigned colours, and any other name
is given one automatically and keeps it. Reuse the existing names where they
fit so the listing stays readable.

## If the build fails

Every file is validated during `pnpm build`, and a bad one stops the build with
the filename and the problem, e.g.

```
content/blogs/my-post.json: "readMinutes" must be a number of at least 1
```

Fix the file and build again. A malformed post never reaches the site.
