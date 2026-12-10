# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A fast, black, showcase-first static portfolio. A recruiter sees all five projects, each with real hardware imagery, on the first laptop screen.

**Architecture:** Astro static site. Each project is one Markdown file with typed frontmatter, rendered to a homepage tile and a project page. Media is prepared once by scripts (photos resized, CAD video re-encoded, hotfire CSVs plotted to SVG) into `src/assets/` and `public/`. Astro's image pipeline handles responsive output. Tests run with `node:test` against the built `dist/` HTML.

**Tech Stack:** Astro 5, plain CSS, Node 22 (portable at `~/.local/share/node22/bin`), Python 3 + PIL + numpy/matplotlib for media scripts, `ffmpeg-static` (npm, dev-only) for video.

**Spec:** `docs/superpowers/specs/2026-12-10-portfolio-design.md`

## Global Constraints

- Site URL: `https://iltebir-danwar-portfolio.vercel.app` (used for canonical and OG URLs).
- Look: black background, white/grey text, one accent, uppercase letter-spaced headings, system font stack. No animations except the CAD loop.
- Homepage weight under **1 MB** before the video. The CAD loop is **≤ 1.5 MB**, muted, `playsinline`, `preload="none"`, has a poster image, and does not autoplay under `prefers-reduced-motion`.
- Homepage order (Layout A): DAQ panel (large, left) · Circuit Boards + Feed System (stacked, right) · TVC + SAR (slim row) · skills row. On phones it's one column in the same order.
- Header: name · "Space Engineering, York University · Avionics / PCB / Embedded" · "Vehicle Integration Lead, Arbalest Rocketry · prev. Fluid & DAQ Lead (Moose 1)" · links LinkedIn · GitHub · Email (resume link only once a phone-free PDF exists).
- Never on the site: phone number, money figures (until the user supplies them), "TODO"/"TBD"/placeholder copy, people photos other than the user, Discord chat content.
- v2 DAQ software wording: "led / architected / defined", never "wrote". v1 C++ drivers + LoRa packing: "wrote".
- Every image has meaningful alt text. Keyboard-navigable, visible focus ring, contrast ≥ 4.5:1.
- Media source originals live in `media-src/` (gitignored); only processed outputs are committed.

## Review Focus

1. **Slow phone connection:** text and tile images render before (and without) the video; the video never blocks the first paint. *Test in Task 5 (`preload="none"`, poster present).*
2. **320 px-wide phone:** no horizontal scroll, and tiles stack in order. *Checked in Task 7 via the browser at 320 and 375 px.*
3. **Missing optional content** (money, Goose 4 flight result, which hotfire was nominal): the page omits the line rather than showing a placeholder. *Test in Task 2 (no TODO/TBD/placeholder strings in `dist`).*
4. **Link previews:** pasting any page URL into LinkedIn shows the name and a hardware photo. *Test in Task 6 (absolute `og:image` on every page).*
5. **Reduced motion:** the CAD loop stays on its poster. *Test in Task 5 (the script checks `matchMedia`; the markup has no `autoplay` attribute).*

---

### Task 1: Scaffold Astro + test harness

**Files:** Create `package.json`, `astro.config.mjs`, `.gitignore`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/pages/index.astro` (stub), `tests/helpers.mjs`, `tests/site.test.mjs`.

**Interfaces:**
- Produces: `npm run build` → `dist/`; `npm test` → `node --test tests/`; `tests/helpers.mjs` exports `readHtml(route: string): string`, `allHtmlFiles(): string[]`, `$(html): cheerio-like` (use `node-html-parser`).
- `Base.astro` props: `{ title: string; description: string; image?: ImageMetadata; path: string }`.

- [ ] Write `tests/site.test.mjs` with `test('home renders name', ...)` asserting that `readHtml('/')` contains `Iltebir Danwar` and `<html lang="en"`.
- [ ] Run `npm test`: it fails (no dist).
- [ ] Scaffold: `astro@^5`, `site` set to the URL above, `.gitignore` with `node_modules dist media-src .astro`. Base layout with header/footer per Global Constraints. Global CSS has variables `--bg:#000 --fg:#f2f2f2 --muted:#9a9a9a --line:#222 --accent:#e8e8e8`.
- [ ] Run `npm run build && npm test`: PASS.
- [ ] Commit `chore: scaffold astro site and test harness`.

### Task 2: Project content collection

**Files:** Create `src/content.config.ts`, `src/content/projects/{daq-panel,circuit-boards,feed-system,tvc,sar-radar}.md`.

**Interfaces:**
- Produces: collection `projects` with schema `{ title: string; tagline: string; status: string; order: number; tile: 'large'|'medium'|'slim'; hero: image(); heroAlt: string; video?: string; poster?: image(); role: string; dates: string; team?: string; tools: string[]; gallery: {src: image(); alt: string; caption: string}[] (default []) ; progression?: {label: string; src: image(); alt: string}[] }`.
- Body: Markdown with `## What I did`, `## Result`, `## Details`.

- [ ] Add tests: `no placeholder copy` (every dist HTML file is free of `/TODO|TBD|lorem|placeholder|546-9383|\(647\)/i`), and `five project pages exist` (`/projects/<slug>/` for all five slugs).
- [ ] Write the schema and the five files. Copy comes from the spec §5 + Discord facts + resume, with numbers and results first. Leave a line out if its fact is unknown.
- [ ] Build + test: the five-pages test fails until Task 4. The placeholder test passes.
- [ ] Commit `feat: project content collection`.

### Task 3: Media preparation

**Files:** Create `scripts/prepare_media.py`, `scripts/plot_hotfire.py`, `scripts/encode_video.mjs`, outputs under `src/assets/<slug>/`, `src/assets/charts/`, `public/video/`.

**Interfaces:**
- `prepare_media.py`: a `PICKS` list of `(source_path, dest_relpath, max_edge)` tuples. It writes JPEG q82 (PNG for renders/diagrams), with longest edge ≤ 2000 px, EXIF orientation applied and EXIF stripped.
- `plot_hotfire.py media-src/hotfire-data/*.csv → src/assets/charts/hotfire-<time>.svg`: tank pressure (psi) vs time (s from first sample), dark theme (bg transparent, fg `#f2f2f2`, grid `#222`), annotates the peak value.
- `encode_video.mjs`: input `~/Downloads/Work_Related/engineering/portfolio_images/Moose Video Full 2.mp4` (fallback `moose-cad.mp4`). Outputs `public/video/cad-loop.mp4` (H.264, 960 px wide, CRF tuned to stay ≤ 1.5 MB, no audio, ≤ 12 s) and `src/assets/feed-system/cad-poster.jpg`.

- [ ] Add a test: `media budget`. Assert that `public/video/cad-loop.mp4` is ≤ 1,572,864 bytes and every file in `src/assets` is ≤ 600 KB.
- [ ] Run it: FAIL.
- [ ] Write and run the three scripts.
- [ ] Run the test: PASS. Visually check the contact sheet of outputs (no people photos, no chat screenshots).
- [ ] Commit `feat: prepared media, hotfire charts, cad loop`.

### Task 4: Project pages

**Files:** Create `src/pages/projects/[slug].astro`, `src/components/{Facts,Gallery,Progression}.astro`.

**Interfaces:** Consumes the `projects` collection. Each page is laid out as: hero (image, or video with poster) → Facts row (Role · Dates · Team · Tools · Status) → body → Progression (side-by-side, if present) → Gallery (captioned, lazy) → back link to `/`.

- [ ] Run the tests: the five-pages test fails.
- [ ] Implement.
- [ ] Run the tests: PASS. Add `every img has alt` (no `<img>` without a non-empty alt across dist): PASS.
- [ ] Commit `feat: project pages`.

### Task 5: Homepage (Layout A)

**Files:** Modify `src/pages/index.astro`. Create `src/components/{ProjectTile,CadLoop}.astro`.

**Interfaces:** `ProjectTile` props `{ project: CollectionEntry<'projects'>; eager?: boolean }`. `CadLoop` props `{ src: string; poster: ImageMetadata; alt: string }`.

- [ ] Add tests:
  - `home links all projects in order`: hrefs order is daq-panel, circuit-boards, feed-system, tvc, sar-radar.
  - `video is lazy`: the `<video>` has `muted`, `playsinline`, `loop`, `preload="none"`, `poster`, and no `autoplay`.
  - `home weight`: home HTML + CSS + every eager image it references ≤ 1,000,000 bytes.
- [ ] Run them: FAIL.
- [ ] Implement a CSS grid: desktop `grid-template-columns: 1.4fr 1fr` with the DAQ tile spanning 2 rows; slim row 2 columns; under 760 px one column. Each tile shows image, title, one-line tagline, status chip, and 3–4 tool tags. The whole tile is a link. CadLoop starts playback through an IntersectionObserver only when `!matchMedia('(prefers-reduced-motion: reduce)').matches`. The first two tile images load eagerly; the rest are lazy.
- [ ] Run the tests: PASS.
- [ ] Commit `feat: homepage layout A`.

### Task 6: SEO, link previews, 404, favicon

**Files:** Modify `src/layouts/Base.astro`. Create `src/pages/404.astro`, `public/favicon.svg`, and an OG image `src/assets/og.jpg` (1200×630, the night-hotfire panel photo with name overlay, made by `prepare_media.py`).

- [ ] Add test `og tags`: every page has `og:title`, `og:description`, `og:image` starting with `https://iltebir-danwar-portfolio.vercel.app/`, and `<link rel="canonical">`.
- [ ] Implement; run tests: PASS.
- [ ] Commit `feat: link previews, 404, favicon`.

### Task 7: Verification in browser

- [ ] Run `npm run dev` via preview, then check:
  - 1440×900: all five tiles are visible without scrolling.
  - 375 and 320 px: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`).
  - Keyboard: Tab reaches every tile with a visible focus ring.
  - Reduced motion: the video stays paused.
- [ ] Fix anything found; rerun `npm run build && npm test`.
- [ ] Commit `fix: verification pass`.

Deploy (push, repoint Vercel, delete old repo) is a separate step after the user reviews the local site.
