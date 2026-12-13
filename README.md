# yashgoyal29.in

Personal portfolio for Yash Goyal. Plain HTML, CSS and vanilla JavaScript — no framework,
no build step, no dependencies. What is in the repo is exactly what gets served.

```
.
├── index.html              home page  (hero, about, experience, work, open source, skills, education, achievements, contact)
├── projects/index.html     the full project archive
├── 404.html
├── CNAME                   custom domain for GitHub Pages
├── favicon.svg
├── robots.txt · sitemap.xml
├── assets/
│   ├── css/style.css       the entire stylesheet
│   ├── js/main.js          theme, nav, scroll reveal, hero seam, logo, copy-to-clipboard
│   ├── js/projects.js      renders projects — you should never need to edit this
│   ├── data/projects.js    >>> ALL PROJECT + OPEN-SOURCE CONTENT LIVES HERE <<<
│   ├── img/                hero portrait + sketch, logo, social card, app icon
│   ├── resume/             the PDF résumé
│   ├── reports/            project reports and posters
│   ├── sites/              the old HTML/CSS/JS demos, served directly
│   └── videos/
└── tools/hero/             scripts that make the hero and logo images (not used by the site)
```

---

## Adding a project

Open **`assets/data/projects.js`**. It is one array. Copy any existing block, paste it where
you want it to appear, and change the fields. Nothing else in the repo needs to change — both
the home page and the projects page read from this file.

```js
{
  tier: "featured",                       // see the table below
  kind: "Research",                       // small grey label above the title
  title: "Under Vehicle Surveillance System",
  context: "CVIG Lab · Advisor: Prof. ...",   // optional — lab, course, advisor
  timeline: "Aug – Nov 2025",             // shown to visitors; keep the format consistent
  summary: "One or two sentences: what it is and why it exists.",
  highlights: [                           // featured tier only; 2–3 bullets
    "What you built and the technique behind it.",
    "The result, with the number if you have one."
  ],
  metric: { value: "95.7%", label: "Recall@10 on MS MARCO" },   // optional
  tech: ["Python", "PyTorch"],
  links: [
    { label: "Live demo", href: "https://..." },
    { label: "Code",      href: "https://github.com/..." },
    { label: "Report",    href: "/assets/reports/your-report.pdf" }
  ]
}
```

### `tier` — the only field that decides where a project shows up

| `tier`        | Where it appears                                              | Layout |
|---------------|---------------------------------------------------------------|--------|
| `"featured"`  | Home page **and** top of `/projects/`                          | Large row with highlights and metric |
| `"hackathon"` | Home page (under Selected work) **and** `/projects/` → "Hackathons" | Card with metric, three across |
| `"course"`    | `/projects/` → "Course & team projects"                        | Compact card |
| `"applied"`   | `/projects/` → "Applied ML & side builds"                      | Compact card |
| `"early"`     | `/projects/` → "Early work", collapsed by default              | One line |

Keep `featured` to about five projects. That section is the one people actually read, and it
stops working the moment it turns into a list. When something new earns a place, move the
weakest featured project down to `course` or `applied` rather than adding a sixth.

### The rest of the fields

- **`highlights`** are only rendered for `featured`. Other tiers show `summary` alone.
- **`metric`** renders a headline number (boxed on featured rows, a slim bar on cards). Leave
  it out when there isn't a real one — an empty-sounding metric is worse than none.
- **`links`** is a plain list, so add as many as the project has. The first one is emphasised
  and the title links to it, so put the best link first (usually a live demo). A `.pdf` href
  automatically gets a document icon; everything else gets an external-link arrow.
- **`timeline`** may be omitted, but every project reads better with a date. Prefer
  `"Jan – Apr 2026"`, or just `"2025"` when the month isn't worth pinning down.
- Any field you leave out simply isn't rendered — nothing breaks and nothing shows empty.

Each project automatically gets an anchor made from its title, so you can link straight to one:
`/projects/#semantic-search-engine`.

Every count on the site (the "All 23 projects" button, the jump links on `/projects/`, the
"7 merged PRs" fact) is computed from this file, so nothing needs updating by hand.

---

## Adding an open-source contribution

At the bottom of **`assets/data/projects.js`** is `window.OPEN_SOURCE`. It renders the
"Open source" section on both pages.

- **A PR got merged:** add `{ number, title, merged: "Mon YYYY" }` to that repository's `prs`
  list under `merged` (copy a whole repository block for a new repo). Add `issue: <n>` when the
  PR fixes a bug report you filed yourself; it shows as "fixes #n, which I reported".
- **A PR is open:** add or extend an entry under `review`. Move it to `merged` once it lands.
- `stars` is a display string (`"10k"`); refresh it occasionally.

---

## Updating everything else

| What | Where |
|---|---|
| About text, "Currently" card | `index.html` → `<section id="about">` |
| Experience and campus roles | `index.html` → `<section id="experience">` |
| Skills groups and their "used in" lines | `index.html` → `<section id="skills">` |
| Education and coursework | `index.html` → `<section id="education">` |
| Achievements | `index.html` → `<section id="achievements">` |
| Contact links and closing note | `index.html` → `<section id="contact">` |
| Open-source section | `assets/data/projects.js` → `window.OPEN_SOURCE` (see above) |
| Résumé PDF | replace `assets/resume/Yash_Goyal_Resume.pdf`, keeping the filename. It is built from the LaTeX master résumé in `~/Desktop/Yash_Resumes/Yash_Goyal_Master_Resume.tex` (`tectonic Yash_Goyal_Master_Resume.tex`, then copy the PDF here) |
| Profile photo | see below |
| Colours, type, spacing | the token block at the top of `assets/css/style.css` |

These sections are written directly in HTML rather than generated from data: they change once
or twice a year, and keeping them in the markup means they load with the page and are visible
to search engines.

### The hero portrait and the logo

The hero is one cut-out of you shown twice: a pen-and-ink drawing on the left and the photo on
the right, with the seam following the pointer (`[data-split]` in `main.js`). The logo next to
the name in the header is a small cut-out photo; `main.js` also draws it in monospace
characters, which decode into the photo on the first page of a visit and come back while the
name is hovered.

All three images come from two photos of you. First cut each person out (macOS 14+):

```bash
swiftc -O tools/hero/cutout.swift -o /tmp/cutout
/tmp/cutout hero-photo.jpg /tmp/portrait-cut.png /tmp/portrait-mask.png
/tmp/cutout logo-photo.jpg /tmp/logo-cut.png /tmp/logo-mask.png
```

Then build the site images from the cut-outs (needs Pillow, numpy and ImageMagick):

```bash
python3 tools/hero/make_assets.py /tmp/portrait-cut.png /tmp/logo-cut.png
```

That writes `assets/img/hero/portrait.webp` (the photo half), `assets/img/hero/sketch.webp`
(the drawing, dark lines on white) and `assets/img/mark.webp` (the logo). The hero
works best with a front-facing, waist-up photo; the logo crop in `make_assets.py` assumes the
head is in the top-left of the cut-out, so adjust the `crop(...)` box for a different photo.

In the stylesheet the drawing is multiplied onto a page-coloured layer so its white
disappears; in dark mode a paper-coloured silhouette sits underneath, so it stays ink on paper
instead of turning into a negative. The `researcher` / `<engineer>` text on either side is plain
HTML in `index.html`.

---

## Running it locally

The pages use root-relative paths (`/assets/...`), so they need a server rather than opening
`index.html` from disk:

```bash
python3 -m http.server 5500
# then open http://localhost:5500
```

There is no build, no install and no `node_modules`. What you see locally is what deploys.

## Deploying

GitHub Pages serves this repository's `main` branch from the root, with `CNAME` pointing at
`yashgoyal29.in`. Pushing to `main` deploys.

Because paths are root-relative, the site must be served from a domain root — which the custom
domain gives it. If you ever drop the custom domain, the `yashg1836.github.io/Portfolio_site/`
URL would need those paths made relative.

## Notes

- Theme follows the system setting on first visit and remembers a manual choice in
  `localStorage` under `yg-theme`. An inline script in `<head>` applies it before first paint,
  so there is no flash of the wrong theme.
- Animations are limited to short fades and hover states, and are disabled entirely for
  visitors who set `prefers-reduced-motion`.
- `assets/videos/WOE_FINAL.mp4` is 77 MB and is committed directly to git. It is only fetched
  when someone clicks the demo link, but if the repo ever needs slimming, moving that file to
  YouTube or Drive and linking out is the single biggest win available.
