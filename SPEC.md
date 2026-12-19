# Christian Rivas's Personal Website: Spec

> **Version:** v0.2 · **Date:** 2026-12-13 · **Status:** Draft, approved for planning. No code written yet.
> **Repo:** `Christian-0606.github.io` · **Live URL:** https://christian-0606.github.io

---

## 0. How to use this spec

**Claude: read this whole file before starting any coding task on this project.** Before writing or changing code:

1. Check that the work is **in scope** (§2) and belongs to the **current phase** (§9).
2. Use the **design tokens and rules** in §6. Never hardcode colors, font sizes, spacing, or animation timings outside `tokens.css`.
3. If a request conflicts with this spec, **point out the conflict and ask** before going ahead.
4. After any change to a decision, **update the relevant section and add a line to the changelog** (§12). The spec must always describe the site as it really is.
5. Placeholder content is marked `[PLACEHOLDER: …]`. Never invent personal facts about Christian. Leave a placeholder instead.

---

## 1. Project overview and goals

**What it is:** a portfolio, professional profile, and personal hub for Christian Rivas. It should feel **warm, playful, and bold**: cool and fun, never corporate.

**Audience:** friends, the general public, and peers/community.

**Visitor goals.** Within one visit, a visitor should be able to:
1. Understand who Christian is **within about 10 seconds** of landing.
2. See **what Christian is building** (software projects, from a hand-written list).
3. **Get in touch in one click.**

**Success criteria**

Hard requirements:
- Works with **JavaScript disabled** (see §6.8). The features that are removed are the theme toggle, the copy-email button, and the project filter chips. The site falls back to the system theme, and the mailto link, the visible email, and the full project grid still work.
- Respects `prefers-reduced-motion` and `prefers-color-scheme`.

Quality **targets** (missing one by a few points does not block launch; record the actual scores in the changelog instead):
- Lighthouse of about **95** in Performance, Accessibility, Best Practices, and SEO, on desktop and mobile, for every page **except 404** (see below).
- No broken or overlapping layouts from **320px to 2560px** wide.
- Fully usable with a **keyboard alone**.

**404 exemption:** GitHub Pages serves `404.html` with a real 404 status, so Lighthouse SEO cannot reach 95 on the live 404 page. The 404 page is exempt from the Lighthouse target. Test it against the local build instead, and exclude it from the sitemap.

---

## 2. MVP scope

### In scope
- Pages: **Home, About, Projects, Contact**, plus a **404** page.
- Projects page driven by a **hand-written projects list** (`src/data/projects.ts`).
- **Light and dark themes**: follow the system setting by default, with a manual toggle that is remembered.
- Responsive layout: designed desktop-first, then adapted to tablet and mobile.
- Contact through a **mailto link** and a copy-email button.
- SEO basics: per-page title and description, Open Graph and Twitter meta tags, a default OG image, `sitemap.xml` (without the 404 page), `robots.txt`, and a canonical URL.
- Favicon (SVG plus a PNG fallback).
- Deployment to GitHub Pages through GitHub Actions.

### Explicitly out of scope (MVP)
Blog · CMS · contact form backend or form service · analytics · custom domain · per-project case-study pages · i18n · comments · newsletter · search · scheduled or cron rebuilds · GitHub API data · page transitions. These are all tracked in §11.

---

## 3. Site map

```
/            Home
/about/      About
/projects/   Projects
/contact/    Contact
/404         Not found (GitHub Pages serves 404.html automatically; not in the sitemap)
```

**Global header:** wordmark "Christian Rivas" (links home) · nav (Home, About, Projects, Contact) · theme toggle (only when JavaScript is on). The current page is shown with `aria-current="page"`.
**Global footer:** social links · email · "Built with Astro" · © year.
**Mobile nav (≤768px):** a menu button that opens a full-width panel. It works without JavaScript through `<details>/<summary>`, and JavaScript adds Escape-to-close and focus handling.

---

## 4. Page-by-page content outline

Every text slot starts as `[PLACEHOLDER: description]`, except the display name, which is **Christian Rivas**. All personal data comes from `src/data/site.ts`, so content changes never touch component code.

### Home `/`
1. **Hero** (the signature moment)
   - Name: **Christian Rivas** (no nickname or wordmark)
   - Tagline: `[PLACEHOLDER: one punchy line, e.g. "I build things for the web and have fun doing it."]`
   - Intro: `[PLACEHOLDER: 1–2 sentences on who I am and what I'm into]`
   - CTAs: **"See my projects"** → `/projects/` · **"Say hi"** → `/contact/`
   - The intro animation is described in §6.7.
2. **Featured projects:** the first 3 entries from `projects.ts`, shown as ProjectCards, with a "See all projects →" link.
3. **"Currently"** strip with three short items:
   - Building: `[PLACEHOLDER]` · Learning: `[PLACEHOLDER]` · Into: `[PLACEHOLDER: a hobby, game, album, or book]`
4. **Contact band:** `[PLACEHOLDER: friendly one-liner]` and a "Say hi" button.

### About `/about/`
1. **Photo** in a playful frame that fits the chosen visual direction. `[PLACEHOLDER: headshot + alt text]`
2. **Bio:** `[PLACEHOLDER: 2–3 short paragraphs: origin story, what I do, what drives me]`
3. **Quick facts:** a fun list of 4–6 items. `[PLACEHOLDER: e.g. "📍 Based in …", "☕ Fuelled by …"]`
4. **Skills and tools** as chips, grouped (Languages · Frameworks · Tools). `[PLACEHOLDER]`
5. **Timeline** (optional): education and work milestones. `[PLACEHOLDER]`. The section is hidden if empty.
6. **Beyond code** (optional): interests and hobbies, with an optional second photo. `[PLACEHOLDER]`
7. **Résumé link** (optional): only shown if `public/resume.pdf` exists and `site.ts` has `resume: true`.

### Projects `/projects/`
1. **Intro line:** `[PLACEHOLDER: e.g. "Stuff I've built, broken, and rebuilt."]`
2. **Project grid** of ProjectCards, in the order of the list in `projects.ts`. Each card shows:
   - Image (if the project has one, with required alt text), otherwise the CSS-only colored block from PatternCard (§7.3)
   - Title
   - Blurb (one sentence)
   - Up to 3 optional tags as chips
   - Links: **Code** (repo) · **Live** (only if a live link is set). Each link has a descriptive accessible name, such as "Code for <title>".
3. **Language filter chips** (nice-to-have, Phase 5): client-side filtering that is a progressive enhancement. With JS off, all projects show.
4. **Empty state** if there are no projects: a friendly message and a link to the GitHub profile.

### Contact `/contact/`
1. **Heading and warm invitation:** `[PLACEHOLDER: e.g. "Want to collaborate, chat, or just say hi? My inbox is open."]`
2. **Big mailto button:** `mailto:[PLACEHOLDER email]?subject=Hi%20Christian%20Rivas`
3. **Copy email button:** progressive enhancement that uses the Clipboard API and shows a "Copied!" message in an `aria-live` region. Hidden when JavaScript is off.
4. The **email address shown as text** too, for people without a mail client. `[PLACEHOLDER: email address]`
5. **Social links** (GitHub, LinkedIn, others). `[PLACEHOLDER]`
6. **Reply note:** `[PLACEHOLDER: e.g. "I usually reply within a few days."]`

### 404
A playful message (`[PLACEHOLDER: e.g. "This page wandered off."]`), a small visual gag that fits the visual direction, and a "Take me home" button. Any copy that uses the owner's name says **Christian Rivas**.

---

## 5. Visual directions

Each direction defines **both light and dark palettes**. The hex values are starting points. **Check every text/background pair for WCAG AA contrast** (4.5:1 for body text, 3:1 for large text and UI elements) before locking the palette, and adjust lightness as needed. Record the final values in §6.1 and the changelog.

### A. "Arcade Pop": energetic, confident, sticker-like
| Token | Light | Dark |
|---|---|---|
| bg | `#FFF8EC` cream | `#140D26` deep plum |
| text | `#1A1033` ink | `#F5EFFF` |
| primary | `#6C2BD9` electric violet | `#A98BFF` |
| accent | `#FF5A5F` hot coral | `#FF7A7E` |
| highlight | `#C6F432` lime (backgrounds only, never text) | `#C6F432` |

- **Contrast note:** coral (`#FF5A5F`) on cream is only about **2.9:1**, so it **fails as text**. Use coral for fills, outlines, and decoration only. Lime stays backgrounds-only. Task 1.4 still runs the full contrast check on every pair.
- **Type:** **Bricolage Grotesque** (variable display, with lots of personality in heavy weights) + **Inter** (body).
- **Details:** chunky 3px outlines, offset hard drop shadows on cards (`6px 6px 0`), sticker-style tags with a slight rotation, and lime highlighter swipes behind key words.
- **Mood:** a zine of stickers on a laptop lid.

### B. "Riso Zine": handmade, indie, print-inspired (not chosen)
| Token | Light | Dark |
|---|---|---|
| bg | `#F6F1E7` paper | `#1B1B2F` |
| text | `#22223B` ink | `#EDE6D6` |
| primary | `#FF3EA5` fluorescent pink | `#FF6FBF` |
| accent | `#0078BF` riso blue | `#4DB2FF` |
| highlight | `#FFC737` sunflower | `#FFC737` |

- **Type:** **Fraunces** + **Atkinson Hyperlegible**.
- **Details:** subtle paper grain, misregistered headlines, halftone-dot hover fills.
- **Mood:** an indie print shop poster.

### C. "Night Garden": dark-first, techy but friendly (not chosen)
| Token | Light | Dark |
|---|---|---|
| bg | `#F4F7FB` | `#0E1525` ink navy |
| text | `#101828` | `#E6EDF7` |
| primary | `#0B8A6B` teal | `#5EF2C2` mint |
| accent | `#C2560A` burnt orange | `#FF9F45` tangerine |
| highlight | `#7C5CD6` | `#C3A6FF` lilac |

- **Type:** **Unbounded** + **IBM Plex Sans** + **JetBrains Mono**.
- **Details:** blurred gradient blobs behind the hero, terminal-style section labels, a single cursor-blink accent.
- **Mood:** a cozy late-night coding session.

> **Chosen direction:** **A. Arcade Pop** (decided 2026-12-13).

---

## 6. Design system

Values below are for the chosen direction (Arcade Pop). The structure would be the same for any direction.

### 6.1 Color tokens (`src/styles/tokens.css`)
```
--color-bg  --color-surface  --color-surface-2
--color-text  --color-text-muted
--color-primary  --color-on-primary
--color-accent  --color-highlight
--color-border  --color-focus
```
**Final values (contrast-checked in task 1.4, 2026-12-15):**

| Token | Light | Dark |
|---|---|---|
| bg | `#FFF8EC` | `#140D26` |
| surface | `#FFFFFF` | `#1F1636` |
| surface-2 | `#F6EBD6` | `#2A1F47` |
| text | `#1A1033` | `#F5EFFF` |
| text-muted | `#5B4F78` | `#BDB0DB` |
| primary | `#6C2BD9` | `#A98BFF` |
| on-primary | `#FFFFFF` | `#140D26` |
| accent | `#FA555A` (was `#FF5A5F`) | `#FF7A7E` |
| highlight | `#C6F432` | `#C6F432` |
| on-highlight (added) | `#1A1033` | `#1A1033` |
| border | `#1A1033` | `#F5EFFF` |
| focus | `#6C2BD9` | `#C6F432` |

Lowest contrast ratios: text-muted on surface-2 is 6.27:1 (light) and 7.50:1 (dark); primary as text is at least 5.65:1; on-primary on primary is 7.03:1 (light) and 7.02:1 (dark); focus on bg is 6.66:1 (light) and 14.69:1 (dark); accent on bg is 3.05:1 (light), for fills and outlines only. Coral and lime are never text. **Coral (`#FA555A`) on surface-2 (`#F6EBD6`) is only about 2.7:1, so coral outlines and other meaningful coral UI parts go on bg or surface only, never on surface-2.**

- Light values sit on `:root`, together with `color-scheme: light`.
- Dark values apply in two places, and the manual toggle always beats the system setting:
  ```css
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) { color-scheme: dark; /* dark tokens */ }
  }
  :root[data-theme="dark"] { color-scheme: dark; /* dark tokens */ }
  ```
  `[data-theme="light"]` therefore forces light even when the system is dark.
- **No-flash theme:** a tiny inline script in `<head>` reads `localStorage.theme` and sets `data-theme` on `<html>` before first paint.
- Components use **only** tokens, never raw hex values.

### 6.2 Typography
- **Fluid type scale** with `clamp()`, ratio about 1.25 at 360px rising to about 1.333 at 1440px. Steps go from `--step--1` (small) to `--step-5` (hero).
- Body text at least `1rem` (16px), up to about 18px on desktop. Line height 1.5 for body and 1.05–1.15 for display.
- Prose width `max-width: 68ch`.
- **Fonts:** self-hosted through **Fontsource** packages: WOFF2, Latin subset, variable fonts where available, `font-display: swap`. Preload only the display font used in the hero.
- At most **2 families plus one optional mono**. Use metric-matched fallback stacks to keep layout shift low.

### 6.3 Spacing and layout
- **4px base scale:** `--space-1` (4px) … `--space-12` (128px), plus fluid `--space-section: clamp(4rem, 8vw, 8rem)`.
- **Containers:** `--container: 1200px` for content and `--container-prose: 68ch`. Gutter `clamp(1rem, 4vw, 2.5rem)`.
- **Breakpoints (desktop-first, max-width):** design at **1440px**, then adapt at
  - `≤1024px`: tablet, with 2-column grids
  - `≤768px`: single column, collapsed nav
  - `≤480px`: tighter spacing and smaller hero
- **Container queries** on ProjectCard, so it adapts to its slot instead of the viewport.
- Large screens (over 1600px): content stays centered and capped, and the background can extend.

### 6.4 Shape
`--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`; `--border-width`; and `--shadow-card` / `--shadow-card-hover`.

### 6.5 Accessibility rules
- Target **WCAG 2.2 AA**.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, and logical heading order.
- A **skip-to-content** link as the first focusable element.
- A highly visible `:focus-visible` ring (2–3px, `--color-focus`, with offset) that is never removed.
- Tap targets at least **44×44px**.
- **Alt text is required** for every content image (the `projects.ts` type makes it mandatory). Decorative images use `alt=""` and decorative SVGs use `aria-hidden="true"`.
- Theme toggle: a `<button>` with `aria-pressed` (or a clear label such as "Switch to dark theme").
- Never rely on color alone to convey information. Links in prose are underlined.
- Text stays readable at 200% zoom with no horizontal scrolling.

### 6.6 Performance budget
| Item | Budget |
|---|---|
| JS per page | ≤ 10 KB target (theme, reveal, copy, nav), hard limit 100 KB |
| Fonts | ≤ 150 KB total |
| Hero image (if any) | ≤ 150 KB, AVIF/WebP |
| LCP | < 2.0s (mid-range mobile, 4G) |
| CLS | < 0.05 |
| INP | < 200ms |

- Images go through **`astro:assets`** (`<Image>`/`<Picture>`): AVIF/WebP, responsive `srcset`, explicit width and height, and `loading="lazy"` below the fold.
- No third-party scripts, embeds, or external fonts.

### 6.7 Animation rules
**Principle: animate only to guide attention or add delight. Never animate just to animate.**

**Allowed moments**
1. **Hero intro:** a single sequence of at most **1.2s** (for example the name popping in, then the tagline, then the CTAs). It plays **once per session**. The animation itself is CSS keyframes, but a small inline JS gate checks `sessionStorage` and only adds the animation class when the intro hasn't played yet (and only when JS is present, see §6.8).
2. **Hover and focus feedback** on cards, buttons, links, and chips: lift, tilt, shadow shift, or underline grow, taking **150–250ms**. Focus gets the same treatment as hover.
3. **Gentle scroll reveals:** fade plus a 16px rise. Each element animates **once**, and items within a group are staggered by 60ms or less.

**Not allowed:** page transitions (deferred, see §11), looping decorative motion, parallax on text, scroll-jacking, auto-playing carousels, and animating layout properties. **Animate only `transform` and `opacity`** (plus `filter` sparingly).

**Tokens:** `--dur-fast: 150ms`, `--dur-base: 250ms`, `--dur-slow: 600ms`; `--ease-out: cubic-bezier(.2,.8,.2,1)`; `--ease-bounce: cubic-bezier(.34,1.56,.64,1)` (playful accents only).

**Reduced motion:** under `@media (prefers-reduced-motion: reduce)`, set durations to about 0.01ms, render reveal targets in their final state, and skip the hero sequence and show its final frame.

**Touch devices**
- Wrap hover effects in `@media (hover: hover) and (pointer: fine)`.
- Touch gets `:active` press states (slight scale-down) and the scroll reveals instead.
- **Nothing important is revealed only on hover.** All card information is visible by default.

**Animation library decision: none for MVP.**
- CSS transitions and keyframes cover hover effects and the hero intro.
- A vanilla `IntersectionObserver` script (`src/scripts/reveal.ts`, about 20 lines) handles reveals. CSS scroll-driven animations (`animation-timeline: view()`) can be added as a progressive enhancement.
- A small library (for example **Motion**, motion.dev) may be added **only** if the hero needs sequencing that CSS can't do cleanly. The reason must be recorded in the changelog, and the library loaded only on the page that needs it.

### 6.8 No-JavaScript behavior
With JavaScript off, the site is fully readable and in its **final visible state**:
- `<html>` ships with `class="no-js"`. The inline `<head>` script (the same one that sets the theme) swaps it to `js` before first paint.
- The **hero and all reveal targets render fully visible** by default. Their starting (hidden/offset) states and the intro and reveal animations exist **only under `.js`**, so nothing is ever stuck invisible.
- The **theme toggle is hidden** under `.no-js` (shown under `.js`). Without JS, the site follows the system theme through the media query.
- The copy-email button and the project filter chips are also hidden or inert under `.no-js`. The mailto link, the visible email, and the full project grid still work.

---

## 7. Technical architecture

### 7.1 Stack
- **Astro**, latest stable at Phase 0 (check on npm), with **static output**.
- **TypeScript** in strict mode.
- **Plain CSS** with custom properties, plus scoped `<style>` in components. No Tailwind, which keeps the design system hand-tuned and simple.
- Integrations: `@astrojs/sitemap` (configured with a filter that leaves out the 404 page).
- Fonts: `@fontsource-variable/*` packages.
- Package manager: **npm**. Runtime: **Node LTS**.
- Dev environment: Windows 11 with PowerShell.

### 7.2 Folder structure
```
christian-0606.github.io/
├─ CLAUDE.md                  # tells Claude to read SPEC.md first
├─ SPEC.md                    # this file
├─ README.md                  # how to run, build, deploy, edit content
├─ astro.config.mjs           # site URL, integrations
├─ tsconfig.json
├─ package.json
├─ .gitignore                 # node_modules, dist, .astro
├─ .github/
│  └─ workflows/
│     └─ deploy.yml
├─ public/
│  ├─ favicon.svg
│  ├─ favicon.png
│  ├─ robots.txt
│  └─ og-default.png          # 1200×630
└─ src/
   ├─ data/
   │  ├─ site.ts              # name, tagline, email, socials, "currently", facts
   │  └─ projects.ts          # hand-written projects list (typed)
   ├─ assets/
   │  ├─ images/              # photos
   │  └─ projects/            # optional project screenshots
   ├─ styles/
   │  ├─ reset.css
   │  ├─ tokens.css
   │  └─ global.css
   ├─ layouts/
   │  └─ BaseLayout.astro     # <head>, Seo, theme + js/no-js script, header/footer
   ├─ components/
   │  ├─ Seo.astro
   │  ├─ Header.astro
   │  ├─ Footer.astro
   │  ├─ ThemeToggle.astro
   │  ├─ Hero.astro
   │  ├─ ProjectCard.astro
   │  ├─ ProjectGrid.astro
   │  ├─ PatternCard.astro    # CSS-only colored block shown when a project has no image
   │  ├─ Chip.astro
   │  ├─ Button.astro
   │  ├─ Reveal.astro
   │  └─ SocialLinks.astro
   ├─ scripts/
   │  ├─ theme.ts
   │  ├─ reveal.ts
   │  ├─ nav.ts
   │  └─ copy-email.ts
   └─ pages/
      ├─ index.astro
      ├─ about.astro
      ├─ projects.astro
      ├─ contact.astro
      └─ 404.astro
```

### 7.3 Projects data (hand-written, no backend)
Projects live in a typed file, **`src/data/projects.ts`** (chosen over YAML because TypeScript can enforce the required fields at build time). **List order is display order.**

Each entry has:

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Card heading |
| `blurb` | yes | One sentence |
| `repo` | yes | Link to the GitHub repo |
| `live` | no | Link to a live site or demo |
| `tags` | no | Short list of chips (cards show up to 3) |
| `image` | no | File in `src/assets/projects/`. **If set, `imageAlt` is required** (enforced by the type). |
| `imageAlt` | only with `image` | Alt text for the image |

```ts
export type Project = {
  title: string;
  blurb: string;
  repo: string;
  live?: string;
  tags?: string[];
} & ({ image?: undefined; imageAlt?: undefined } | { image: ImageMetadata; imageAlt: string });

export const projects: Project[] = [
  // [PLACEHOLDER: real projects added in Phase 5 / 7]
];
```

**PatternCard:** when a project has no image, the card shows a plain **CSS-only colored block** using theme colors (tokens only, no generated SVG). No external image hotlinks.

The automatic GitHub pipeline is a future option (§11).

### 7.4 Site data
`src/data/site.ts` exports a typed object: `name, tagline, intro, email, socials[], currently{building, learning, into}, quickFacts[], skills{}, timeline[], resume:boolean`. `name` is **"Christian Rivas"**. The header wordmark, the SEO titles, and the 404/Contact copy read it from here. Every other value starts as a `[PLACEHOLDER: …]` string (the email stays a placeholder for now).

### 7.5 Project location (decided)
The repo lives **outside OneDrive** at `C:\dev\christian-0606.github.io`, so syncing never slows or locks `node_modules`, `dist`, or `.astro`. Git plus GitHub is the backup.

---

## 8. GitHub Pages deployment plan

### 8.1 One-time setup
1. On GitHub (account **Christian-0606**), create a **public** repo named **`Christian-0606.github.io`**. This exact name makes it a *user site* served at the root URL.
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. In `astro.config.mjs`, set the site URL (no `base`, because user sites are served from the root):
   ```js
   import { defineConfig } from 'astro/config';

   export default defineConfig({
     site: 'https://christian-0606.github.io',
   });
   ```
4. Push to `main`, and the workflow deploys the site.

### 8.2 Workflow `.github/workflows/deploy.yml`
- **Triggers:** `push` to `main` and `workflow_dispatch` (the manual **Run workflow** button).
- **Permissions:** `contents: read`, `pages: write`, `id-token: write`.
- **Concurrency:** group `pages`, `cancel-in-progress: false`.
- **Jobs:**
  - `build`: `actions/checkout`, then the official **`withastro/action`** (pin the current major version from the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github) when writing the file).
  - `deploy`: `needs: build`, environment `github-pages`, using **`actions/deploy-pages`** (pin the version from the same guide).

### 8.3 Adding a custom domain later
1. Buy a domain from any registrar.
2. **Verify the domain** in GitHub account settings (Settings → Pages → Verified domains) to prevent takeover.
3. Set up DNS:
   - Apex (`example.com`): 4 `A` records plus 4 `AAAA` records pointing to the GitHub Pages IPs (listed in GitHub's docs).
   - `www`: a `CNAME` record pointing to `christian-0606.github.io`.
4. In the repo, go to **Settings → Pages → Custom domain**, enter the domain, and save.
5. Add `public/CNAME` containing the domain, so it survives deploys.
6. Update `site` in `astro.config.mjs` to the new URL.
7. Once the certificate is issued, tick **Enforce HTTPS**.

### 8.4 Upgrading contact to a form later
1. Keep the mailto link as a fallback.
2. Add a static HTML `<form method="POST" action="…">` that posts to a third-party service such as **Formspree** or **Web3Forms**. No backend is needed.
3. Add a honeypot field for spam, labeled fields, and an accessible error state.
4. Add a `/thanks/` success page.
5. Put the service's form ID in `site.ts`.

---

## 9. Phased build plan

Each task is small and ends in a **working, committed** state. Do them in order. Mark them `[x]` as they're completed.

### Phase 0: Setup
- [x] 0.1 Install Node LTS and Git, and confirm with `node -v` and `git --version`.
- [x] 0.2 Decide the project location: `C:\dev\christian-0606.github.io`, outside OneDrive (§7.5). Move `SPEC.md` and `CLAUDE.md` there.
- [x] 0.3 `npm create astro@latest` with the minimal template, TypeScript strict, no git (it gets initialized next).
- [x] 0.4 `git init`, add `.gitignore`, and make the first commit.
- [x] 0.5 Create the GitHub repo `Christian-0606.github.io`, add it as a remote, and push `main`.
- [x] 0.6 Set `site` in the config and add `@astrojs/sitemap` (excluding the 404 page).
- [x] 0.7 Write a `README.md` covering run, build, and deploy.

### Phase 1: Design foundation
- [x] 1.1 Christian picks a visual direction (§5): **A. Arcade Pop**.
- [x] 1.2 `reset.css` and `global.css` (base element styles, prose, links, focus ring).
- [x] 1.3 `tokens.css`: colors for both themes (with the selector scoping from §6.1), type scale, spacing, radius, shadows, motion.
- [x] 1.4 Check the contrast of every text/background pair and adjust. Remember that coral fails as text on cream (§5). Record the final values in §6.1.
- [x] 1.5 Install the fonts through Fontsource, preload the display font, and set the fallback stacks. **Measure the real subset sizes** of Bricolage Grotesque and Inter against the 150 KB font budget (§6.6). If they're over, use axis-limited Fontsource variants (for example weight-only instead of every axis).
- [x] 1.6 Build a temporary `/styleguide` page that shows the tokens, type, buttons, and chips. It must be noindexed and removed before launch (removal is task 8.8). It is also excluded from the sitemap.

### Phase 2: Site shell
- [x] 2.1 `BaseLayout.astro` with the `Seo` component (title, description, OG, canonical) and the `no-js`/`js` class plus theme script.
- [x] 2.2 No-flash theme script plus `ThemeToggle` (hidden under `.no-js`).
- [x] 2.3 `Header` with nav, `aria-current`, and the mobile `<details>` menu, plus `nav.ts` enhancement.
- [x] 2.4 `Footer` with `SocialLinks`.
- [x] 2.5 Skip link and landmark check.
- [x] 2.6 `404.astro`.

### Phase 3: Deploy early
- [x] 3.1 Write `deploy.yml` (§8.2).
- [x] 3.2 Set Pages Source to GitHub Actions, push, and confirm the placeholder site is live at https://christian-0606.github.io.
- [x] 3.3 Confirm the manual **Run workflow** button works.

### Phase 4: Pages with placeholders
- [x] 4.1 `site.ts` with every placeholder field (name is "Christian Rivas").
- [x] 4.2 Home: static hero, "currently" strip, contact band (featured projects come in Phase 5).
- [x] 4.3 About: all sections, with optional sections hidden when empty.
- [x] 4.4 Contact: mailto button, visible email, `copy-email.ts`, socials.
- [x] 4.5 Projects: page layout with 3 hardcoded sample cards.
- [x] 4.6 Responsive pass on every page at 1440, 1024, 768, 480, and 320.

### Phase 5: Projects
- [x] 5.1 `src/data/projects.ts` with the `Project` type (§7.3) and 1–3 real entries.
- [x] 5.2 `PatternCard`: the CSS-only colored block for projects without an image.
- [x] 5.3 `ProjectCard` and `ProjectGrid`, with container queries.
- [x] 5.4 Featured strip on Home (the first 3 entries).
- [x] 5.5 Empty state on the Projects page.
- [ ] 5.6 *(Nice-to-have, deferred)* language filter chips. Skipped: with one project it adds nothing. Revisit when there are enough projects.

### Phase 6: Motion and delight
- [x] 6.1 Hero intro sequence (CSS keyframes, small JS gate, once per session, `.js` only).
- [x] 6.2 Card, button, and link hover effects (desktop) and `:active` press states (touch).
- [x] 6.3 `Reveal` component and `reveal.ts` (`.js` only).
- [x] 6.4 Reduced-motion pass: turn on the OS setting and check every animation.
- [ ] 6.5 *(Deferred)* One small easter egg (optional, see §11). Skipped for now; revisit later.

### Phase 7: Real content
- [ ] 7.1 Interview sessions (§10), then Claude drafts the copy and Christian edits it.
- [ ] 7.2 Replace every `[PLACEHOLDER]` in `site.ts` and the pages.
- [ ] 7.3 Process the photos (crop, alt text, through `astro:assets`).
- [ ] 7.4 Final project entries and screenshots (with alt text) in `projects.ts`.
- [ ] 7.5 OG image (1200×630) and favicon.

### Phase 8: QA and launch
- [ ] 8.1 Lighthouse on every page except 404, desktop and mobile, aiming for about 95 on each score (a target, not a blocker). Test the 404 page against the local build. Record the actual scores in the changelog.
- [ ] 8.2 Automated a11y check (axe DevTools) plus a full keyboard-only pass.
- [ ] 8.3 Screen-reader spot check (Windows Narrator or NVDA).
- [ ] 8.4 Viewports from 320 to 2560, plus 200% zoom.
- [ ] 8.5 JavaScript-disabled check (§6.8): hero and reveal content visible, toggle hidden.
- [ ] 8.6 Broken-link check, and confirm `sitemap.xml` does not list the 404 page.
- [ ] 8.7 Search for `[PLACEHOLDER` and `[PENDING`: there must be zero results.
- [ ] 8.8 Remove `/styleguide`, do a final deploy, and share the link 🎉

---

## 10. Content checklist and interview plan

### What Christian needs to supply
- [x] Display name: **Christian Rivas** (no nickname or wordmark)
- [ ] Tagline. Claude will offer 5–10 options.
- [ ] Short intro (1–2 sentences)
- [ ] Bio material. The interview below covers this.
- [ ] Email address for the mailto link (consider a dedicated one to limit spam)
- [ ] Social links: GitHub (`Christian-0606`), LinkedIn, and any others
- [ ] Photos: 1 headshot plus 1 optional "fun" photo, ideally at least 1200px on the long side
- [ ] Projects to feature, in order. For each: a one-sentence blurb, repo link, optional live link, and an optional screenshot with alt text
- [ ] Skills and tools, grouped
- [ ] "Currently" items: building, learning, into
- [x] 4.6 quick facts or fun facts
- [ ] Timeline milestones (optional)
- [ ] Résumé PDF (optional)
- [ ] Reply-time note
- [ ] Favicon or logo idea (or let Claude design a simple monogram)
- [x] The chosen visual direction (§5): Arcade Pop

### How Claude helps: interview plan
Three short sessions, each with **5–8 questions**, asked one or two at a time:
1. **Who you are:** your story so far, what you're into, how friends would describe you, what you want people to feel after visiting.
2. **What you build:** for each featured project: what problem it solves, why you made it, what you learned, and what you're proud of.
3. **Voice and taste:** words and tones you like or hate, sites or people whose vibe you admire, and how formal or silly to go.

**After the interviews,** Claude drafts the bio in **2–3 tone variants** (for example chill, punchy, nerdy), plus tagline options, project blurbs, "currently" items, and microcopy (404 page, contact invitation, empty states). **Christian edits and has final say on every word.** Claude never invents facts.

---

## 11. Future considerations
- **Smooth page transitions (Astro `ClientRouter`)**: a subtle crossfade between pages. When added, scripts (theme, nav, reveal, copy-email, hero gate) must re-run after each swap (`astro:page-load`), and the theme setting and `js`/`no-js` class on `<html>` must survive page swaps (`astro:after-swap`). Disable the animation under reduced motion.
- **Auto-pull projects from GitHub at build time.** The full design, kept here so it isn't lost. It can replace the hand-written list later **without changing the card design**, because the loader would produce the same fields the cards already use.

  *Curated list:* a `src/data/projects.yaml` with the ordered repos to feature. Order = display order.
  ```yaml
  # Only repos listed here appear on the site. Order = display order.
  - repo: my-cool-app            # required: repo name under github.com/Christian-0606
    title: My Cool App           # optional override
    blurb: A short, human sentence about it.   # optional override
    image: my-cool-app.png       # optional, file in src/assets/projects/
    imageAlt: Screenshot of …    # required if image is set
    tags: [astro, typescript]    # optional, replaces GitHub topics on the card
    hidden: false                # optional, keep in file but don't show
  ```

  *Loader* (in `src/content.config.ts`, with helpers in `src/lib/github.ts`):
  1. Read and validate `projects.yaml` with a Zod schema.
  2. For each entry, `GET https://api.github.com/repos/Christian-0606/{repo}` with headers `Accept: application/vnd.github+json`, `X-GitHub-Api-Version`, and `Authorization: Bearer $GITHUB_TOKEN` when the token is present.
  3. Keep: `name, description, html_url, homepage, language, stargazers_count, topics, pushed_at, archived`.
  4. **Merge:** YAML overrides win over GitHub fields.
  5. Store each entry in the content store, keyed by repo and keeping the YAML order.

  *Auth:* in CI, the workflow passes the built-in `GITHUB_TOKEN` as an env var in `deploy.yml` (5,000 requests/hour). Locally the token is optional (60 requests/hour unauthenticated is plenty), read from a gitignored `.env` (with a committed `.env.example`).

  *Fail soft:* a 404, rate limit, or network error logs a **build warning** and falls back to YAML-only fields (the title comes from the repo name, and the link goes to `https://github.com/Christian-0606/{repo}`). **The build never fails because of GitHub.** A malformed YAML file *should* fail the build with a clear message.

  *Card extras this would unlock:* title and blurb fallbacks from GitHub, primary language, star count (hidden if 0), "Updated <Month YYYY>" from `pushed_at`, and an "Archived" badge.

  *Images:* if `image` is set, it goes through `astro:assets`. Otherwise PatternCard is used (it could be upgraded to a generated pattern tinted by language). No external image hotlinks. Public repos only.

  *Refreshing data:* GitHub data would be fetched **only at build time**. To refresh it, push any change to the site repo or use **Actions → Deploy → Run workflow**. A scheduled rebuild (cron in `deploy.yml`) or a `repository_dispatch` from other repos would remove the manual step.
- **Blog / notes:** Astro content collections plus MDX, an RSS feed, and tag pages.
- **Project case-study pages** (`/projects/[slug]/`) with write-ups and images.
- **Custom domain** (§8.3).
- **Contact form service** (§8.4).
- **Scheduled rebuild** (a cron trigger in `deploy.yml`), for use with the GitHub auto-pull above.
- **Privacy-friendly analytics:** GoatCounter, Plausible, or Cloudflare Web Analytics.
- **"/now" and "/uses" pages.**
- **Guestbook or webring** for the personal-web vibe.
- **Easter egg:** a Konami-style key sequence, a hidden third theme, or confetti on the contact button.
- **Per-page generated OG images.**
- **i18n.**
- **GitHub contribution graph or pinned repos** (fetched at build time).

---

## 12. Changelog
- **v0.11, 2026-12-19:** Tasks 6.1-6.4 done; 6.5 (easter egg) **deferred**. Phase 5 deploy (`7704dae`) confirmed successful through GitHub's public API. **6.1 Hero intro:** name pops (600ms, `--ease-bounce`), tagline sticker pops (starts 250ms, `--ease-bounce`), intro line and buttons rise (`--ease-out`); everything ends at 1.1s. Only `transform` and `opacity` are animated. A tiny inline script in the Home `<head>` (via a new `head` slot in `BaseLayout`) checks `sessionStorage.introPlayed`, adds `html.intro-play` and sets the flag; it skips under reduced motion. It lives on Home only, so visiting /about/ first doesn't use up the intro. The CSS only exists under `.js.intro-play`, so no JS, a reload in the same tab, or reduced motion show the hero in its final state. **6.2 Hover and focus:** every control that had a hover effect now has the same effect on `:focus-visible` (buttons, 404 button, nav underline, menu button, theme toggle, social links, project cards via `:has(:focus-visible)`, the card link arrows). Hover stays inside `(hover: hover) and (pointer: fine)`; touch gets `:active` press-downs. New: chips tilt on hover (chips are labels, so no focus state), card link arrows nudge, "See all projects" nudges. **6.3 Reveals:** new `Reveal` component plus `src/scripts/reveal.ts` (IntersectionObserver, each element once, fade plus `--reveal-rise` 1rem = 16px, stagger `--reveal-stagger` 60ms by `index`). Used on Home below the hero (featured heading, project cards, see-all, Currently, contact band), About sections below the top block, and the project cards. New tokens: `--reveal-rise`, `--reveal-stagger`. Things are hidden only after `reveal.ts` adds `html.reveal-ready`, so a missing or failed script can never leave content invisible; tabbing into a faded-out item reveals it. **6.4 Reduced motion:** the intro gate and `reveal.ts` both skip, and CSS also forces final states and `transition: none`. **Tested** in Chrome (Playwright): first visit plays (4 animations, longest ends at 1100ms, only transform/opacity), same-tab reload doesn't, a new tab and a new window do; reduced-motion emulation and JavaScript off both leave every hero and reveal element at opacity 1 with no transform; keyboard focus produces the same transform and shadow as hover; no console errors. **JS size:** about 2.0 KB raw (0.8 KB gzipped) per page on Home, all inline, against the 10 KB target.
- **v0.10, 2026-12-19:** Tasks 5.1-5.5 done; 5.6 (language filter chips) **deferred** because one project makes a filter pointless. `projects.ts` has one real entry, Personal website (repo, live link, tags Astro / TypeScript / CSS, no image). `PatternCard` is a CSS-only color block with a sticker circle holding the project's first letter and a tilted square; the color rotates through primary / accent / highlight. `ProjectCard` is its own container (`container-type: inline-size`): stacked in a narrow slot, picture-left / text-right once its slot is 40rem wide. `ProjectGrid` uses `auto-fit` columns (new token `--card-min`: 22rem), so one project fills the row, two share it, three make three columns; this is what keeps the Home strip looking intentional with a single project. Links read "Code for <title>" and "Live for <title>" (`Live` only when set). Hover lift is inside `(hover: hover) and (pointer: fine)`, touch gets an `:active` press. Home has a Featured projects strip (first 3, plus "See all projects ->") placed before Currently, hidden if the list is empty. Projects page empty state: dashed box, a `[PLACEHOLDER]` message in `site.ts` and a GitHub profile button (tested by emptying the list, then restored). Checked Home and Projects in light and dark at 1440, 768 and 320: no sideways overflow, no console errors, both card links go to the right addresses.
- **v0.9, 2026-12-16:** Tasks 4.4–4.6 done. Contact page: mailto button, visible email, `copy-email.ts` copy button with a "Copied!" message in an `aria-live` region (hidden under `.no-js`), socials, reply note; all words in `site.ts` (`contact`). While the email is a placeholder, the mailto and copy buttons render disabled (dashed outline) and nothing links to or copies a fake address; with a real email they turn on automatically (tested with a temporary address, then reverted). `Button` gained a `disabled` state. Projects page: intro plus 3 hardcoded sample cards (colored block, title, blurb, up to 3 tags, "Code"/"Live" shown as plain text until a real link is set, with names like "Code for <title>"); Phase 5 replaces them. Responsive pass at 1440/1024/768/480/320 in light and dark on all five pages: no sideways overflow, no console errors (the 404 page only logs its own 404 status), every button and link at least 44px tall. Fixes: header wrapped at 320px (smaller wordmark and gaps at 480px and below), footer "Astro" link was 36px tall, hero coral shape overlapped the name at 480px and below (hidden there), "Rivas" now sits flush left when it wraps.
- **v0.8, 2026-12-16:** Tasks 4.1–4.3 done. `site.ts` now holds all Home/About copy slots (`home`, `about`) on top of the §7.4 fields; timeline and "Beyond code" are empty and `resume` is false, so those About sections and the résumé link are hidden (checked in the built HTML). New shared `Button` (primary / secondary / highlight) and `Chip` components. Home: static hero (lime swipe on the last word of the name, sticker tagline, static decorative shapes), Currently strip, contact band. About: photo slot with a CSS-only frame until a photo is set, bio, quick facts, grouped skill chips, optional timeline / beyond code / résumé (résumé needs `resume: true` and `public/resume.pdf`). Checked light and dark at desktop and phone width.
- **v0.7, 2026-12-16:** Phase 3 done. `deploy.yml` written per §8.2 with versions from the Astro guide: `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`. Push run and manual "Run workflow" run both succeeded. Live site loads; `/nope` serves the 404 page with a real 404 status.
- **v0.6, 2026-12-15:** Tasks 2.4–2.6 done. `Footer` + `SocialLinks` read everything from `site.ts`; a social link or the email that is still a `[PLACEHOLDER…]` shows as plain text, not a link. Icons are inline SVGs with `aria-hidden="true"` and every link has a visible text label. Skip link ("Skip to content") is the first element in `<body>`, hidden until focused, jumps to `<main id="main">`. Landmark check on the built pages (home, 404, styleguide): one header, nav, main, footer and h1 each; headings in order. `404.astro`: noindex, playful placeholder message, inline-SVG gag (a lime "0" that wandered off), "Take me home" button; h1 is "Page not found". Confirmed `sitemap-0.xml` lists only `/` (no 404, no styleguide).
- **v0.5, 2026-12-15:** Tasks 2.1–2.3 done. `src/data/site.ts` created (name set, everything else `[PLACEHOLDER: …]`). `BaseLayout` + `Seo` (title format "Page | Christian Rivas", home is just the name; canonical, Open Graph, Twitter tags; `noindex` prop; display-font preload moved here from `/styleguide`). Theme: one inline head script (no-js to js, saved theme before paint), `ThemeToggle` (hidden under `.no-js`, label switches between "Switch to dark theme" and "Switch to light theme"), `theme.ts`. Header: wordmark, nav with `aria-current`, a plain list on wide screens and a `<details>` menu at 768px and below (the two lists are never shown together), `nav.ts` for Escape, close on link click, and focus back to the button. `/styleguide` now uses the layout and the real toggle. **Not done yet:** no `og:image` tag, because `public/og-default.png` doesn't exist yet (the default OG image comes later). Tested in Chrome: toggle, reload persistence, no flash, mobile menu, and JavaScript off.
- **v0.4, 2026-12-15:** Tasks 1.5 and 1.6 done. §6.1 note: coral on surface-2 is only ~2.7:1, so meaningful coral UI parts sit on bg or surface only. **Fonts:** Fontsource variable WOFF2, Latin subset, weight axis only (`latin-wght`), written as our own `@font-face` rules in `src/styles/fonts.css` so only the Latin files reach the build. Measured in `dist`: full-axis files were 131,548 + 72,920 = 204,468 B (about 200 KB, over budget); weight-only files are 41,248 + 48,368 = 89,616 B (about 87.5 KB, within the 150 KB budget). Inter has a metric-matched Arial fallback; Bricolage Grotesque uses a plain fallback stack (its metrics are not set up). The display font is preloaded on `/styleguide` for now; the preload moves to the shared layout in Phase 2. New tokens: `--font-display`, `--font-body`, `--font-mono`, `--rotate-sticker`. Temporary `/styleguide` page added (noindex, filtered out of the sitemap); remove in task 8.8.
- **v0.3, 2026-12-15:** Tasks 1.2, 1.3 and 1.4 done. Added `--color-on-highlight` (ink text on lime, because light text on lime is only 1.14:1 in dark mode) and focus-ring tokens. Light accent coral lightened from `#FF5A5F` to `#FA555A` so it reaches 3:1 on cream (2.89 to 3.05) for outlines. Final colors recorded in §6.1.
- **v0.2, 2026-12-13:**
  - **Decisions recorded:** visual direction set to **A. Arcade Pop** (§5, task 1.1 done). Project location decided: `C:\dev\christian-0606.github.io`, outside OneDrive (§7.5, task 0.2 done); §7.2 folder name made consistent. Display name is **Christian Rivas** (no nickname or wordmark), used in `site.ts`, the header wordmark, and 404/Contact copy. Hero tagline and intro stay placeholders; email stays a placeholder.
  - **Page transitions removed from the MVP:** `<ClientRouter />` / View Transitions taken out of §3, §6.7, §7.2 (BaseLayout comment), Phase 2, and old task 6.4 (Phase 6 tasks renumbered 6.1–6.5). Added to §11 as "Smooth page transitions", noting that scripts and the theme setting must survive page swaps.
  - **Hand-written projects list replaces the GitHub auto-pull:** new `src/data/projects.ts` (title, blurb, repo link, optional live link, optional tags, optional image with required alt text; list order = display order). Removed from the MVP: GitHub API loader, `src/lib/github.ts`, the Zod loader in `content.config.ts`, fail-soft behavior, `GITHUB_TOKEN` in `deploy.yml` and `.env.example`, star count and "Updated <Month YYYY>" on cards, the "Archived" badge, and old §8.3 (refreshing project data; later sections renumbered). PatternCard simplified to a CSS-only colored block. Phase 5 rewritten and shortened (language filter kept as nice-to-have). The full GitHub pipeline design moved to §11 as "Auto-pull projects from GitHub at build time".
  - **Quality targets softened (§1):** Lighthouse about 95, 320–2560px, and keyboard-only are now "targets". Missing one by a few points doesn't block launch; actual scores are recorded in the changelog. No-JS and reduced-motion stay hard requirements.
  - **Fixes:** 404 exempt from the Lighthouse target (test against the local build) and excluded from the sitemap (§1, §2, §3, §7.1, tasks 0.6, 8.1, 8.6). New §6.8 "No-JavaScript behavior": hero and reveal targets render in their final state without JS, `no-js`/`js` class pattern, animations added only under `.js`, theme toggle hidden without JS. §6.7 "CSS keyframes only" reworded to allow the small `sessionStorage` JS gate. §6.1 dark media query scoped to `:root:not([data-theme="light"])` so the manual toggle wins, with `color-scheme` set.
  - **No-JS wording aligned:** §1 now lists the three features removed without JavaScript (theme toggle, copy-email button, project filter chips), matching §6.8.
  - **Also:** Arcade Pop contrast note added to §5 (coral about 2.9:1 on cream, so fills/outlines/decoration only; lime backgrounds-only; task 1.4 still runs the full check). Task 1.5 now measures real Bricolage Grotesque and Inter subset sizes against the 150 KB budget and allows axis-limited Fontsource variants. Formatting repaired throughout (code fences, numbered steps in §8.1, §8.3 and §8.4, tables, lists). Phase list, folder structure, site map, and success criteria cross-checked for consistency. `CLAUDE.md` already existed, so it was left unchanged.
- **v0.1, 2026-12-12:** Initial spec. Decisions: Astro static on GitHub Pages (`Christian-0606.github.io`); projects pulled from GitHub at build time and curated through `projects.yaml`; rebuild on push plus manual dispatch; light and dark themes with a toggle; no animation library for MVP; mailto contact. Visual direction pending (A, B, or C).
