# Careers content

Each role is one JSON file in this folder. The filename (without `.json`)
becomes the URL: `technical-co-founder.json` → `/careers/technical-co-founder`.

- **Add a role:** copy an existing file, edit it, rebuild/redeploy.
- **Close a role:** set `"status": "closed"` (it leaves `/careers` and its
  detail page is no longer generated), or delete the file.
- The build fails with a precise message if a file is invalid.
- With no open roles, `/careers` shows a "no openings right now" panel.

## Fields

| Field                                               | Required | Notes                                                                |
| --------------------------------------------------- | -------- | -------------------------------------------------------------------- |
| `title`                                             | yes      | Role title.                                                          |
| `category`                                          | yes      | Eyebrow, e.g. `"Leadership & Engineering"`.                          |
| `status`                                            | no       | `"open"` (default) or `"closed"`.                                    |
| `order`                                             | no       | Number; lower shows first. Without it, newest `postedAt` first.      |
| `postedAt`                                          | yes      | ISO date `YYYY-MM-DD`; drives "posted … ago".                        |
| `validThrough`                                      | no       | ISO closing date (used in search-engine JobPosting data).            |
| `workplace`                                         | yes      | Listing tag, e.g. `"On-Site"`, `"Hybrid"`, `"Remote"`.               |
| `employmentType`                                    | yes      | e.g. `"Full-time"`, `"Part-time"`, `"Contract"`, `"Internship"`.     |
| `summary`                                           | yes      | One paragraph for the listing card.                                  |
| `focusAreas`                                        | yes      | Array of strings ("Key Focus Areas").                                |
| `idealProfile`                                      | yes      | One sentence ("Ideal Profile: …").                                   |
| `location`, `roleType`, `salary`, `workArrangement` | no       | Detail-page meta row; omitted items are hidden.                      |
| `aboutHeading`, `about`                             | no       | Heading + array of paragraphs ("About the opportunity").             |
| `responsibilities`                                  | no       | Array of `{ "title", "text" }`.                                      |
| `requirements`                                      | no       | Array of strings ("What We're Looking For").                         |
| `advantages`                                        | no       | Array of strings ("Additional Experience — An Advantage").           |
| `whyJoin`                                           | no       | Paragraph in the green "Why Join NexGen?" panel.                     |
| `employmentTerms`                                   | no       | Shown in that panel as "Employment terms: …".                        |
| `slug`                                              | no       | Override the URL slug (lowercase-with-hyphens). `apply` is reserved. |
