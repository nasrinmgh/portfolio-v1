# Elena Mohagheghi — Portfolio

A personal portfolio for **Elena Mohagheghi**, aspiring full-stack developer.

> From pixels to logic, from ideas to solutions.

Built as a single Node project: a **React + Vite** frontend and a small **Express** API that serves the site content and the project list. Interface motion is driven by **[Motion](https://motion.dev/)** (Motion for React / Framer Motion), the scroll choreography by **GSAP + ScrollTrigger**, and a small procedural **Three.js** companion robot ("EM-01") lives in the hero and travels along with the scroll.

---

## Highlights

- **Editorial hero** with a masked word-by-word title reveal, scroll parallax, a single floating code card and a seamless toolkit ticker.
- **3D companion robot (EM-01)** — a procedural Three.js character built from primitives (no model files). It peeks out from behind the hero code card, drifts to the right edge of _Work_ and points at the project cards, waves through _About_ and _Contact_, and exits over the footer. On smaller screens it stays in the hero and scrolls out with it as you leave. A static SVG poster is shown while the lazy chunk loads, when WebGL is unavailable, or with reduced motion.
- **Bento project grid** — 7 projects in a 6-column grid with featured, standard and wide tiles, subtle pointer-driven 3D tilt on the cards and a spring lift on hover.
- **Project detail dialog** — portal-rendered modal with cover art, overview, key features, tech stack, links, focus trap, Escape/backdrop close and scroll lock.
- **Quiet, warm palette** — one cobalt accent on warm paper (light) or deep ink (dark), with soft tints and hairlines instead of multi-hue gradients. Project cover art is the only place that carries its own illustration colours.
- **Light / dark theme** — applied before first paint (no flash), remembered in `localStorage` under `portfolio-theme`, follows `prefers-color-scheme` on first visit.
- **Scroll-linked motion** — top scroll-progress bar, scroll-spy navigation with a sliding active pill, scroll-triggered reveals with blur, magnetic buttons, and the robot's GSAP/ScrollTrigger station blending.
- **Direct contact channels** — email (mailto + copy-to-clipboard button) plus GitHub and LinkedIn links in the contact card and footer. No contact form and no message storage on the server.
- **Reduced motion respected** — `MotionConfig reducedMotion="user"` plus `useReducedMotion()` checks; the WebGL companion is not mounted at all (the poster takes its place), and no content is hidden or transformed when the visitor prefers reduced motion.
- Local fonts (no third-party requests), responsive from 320 px up, skip link, keyboard-friendly controls.

---

## Tech stack

| Layer    | Choice                                                                                   |
| -------- | ---------------------------------------------------------------------------------------- |
| Frontend | React 19, Vite 8, Motion 15 (`motion/react`)                                             |
| Robot    | Three.js 0.188 (lazy-loaded chunk) + GSAP 3.15 / ScrollTrigger                           |
| Backend  | Node.js, Express 5                                                                       |
| Styling  | One hand-written stylesheet (`client/src/styles.css`), CSS custom properties for theming |
| Fonts    | Inter + Space Grotesk, self-hosted in `client/public/fonts/`                             |
| Data     | JSON files on disk (`server/data/site.json`, `server/data/projects.json`)                |

No database, no build-time content pipeline, and no downloaded 3D models — the robot is procedural Three.js geometry, and project screenshots are plain files in `client/public/covers/`. Edit the JSON and refresh. Three.js only drives the robot canvas; everything else is React + Motion, and GSAP is only used for the robot's scroll timeline.

---

## Getting started

Requirements: **Node.js 20.19+ or 22.12+** (Vite 8) and npm.

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts both processes with `concurrently`:

- **API** — `node --watch server/index.js` on http://localhost:3000 (auto-restarts on server/data changes)
- **Web** — Vite dev server on http://localhost:5173 (hot reload, proxies `/api` → port 3000)

Open **http://localhost:5173**.

### Production build

```bash
npm run build   # outputs the static site to dist/
npm start       # Express serves dist/ + the API on http://localhost:3000
```

`npm run preview` runs the build and starts the server in one step.

### Scripts

| Script            | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | API + Vite dev server together                        |
| `npm run dev:api` | Only the Express API with watch mode                  |
| `npm run dev:web` | Only the Vite dev server                              |
| `npm run build`   | Production build into `dist/`                         |
| `npm start`       | Serve `dist/` and `/api` from Express (needs a build) |
| `npm run preview` | `npm run build && node server/index.js`               |

---

## Project structure

```text
portfolio/
├─ client/
│  ├─ index.html               # meta, favicon, pre-paint theme script
│  ├─ public/
│  │  ├─ favicon.svg
│  │  └─ fonts/                # Inter + Space Grotesk woff2
│  └─ src/
│     ├─ main.jsx
│     ├─ App.jsx               # data fetching, theme, layout, loader/error screens
│     ├─ styles.css            # design tokens, layout, themes, responsive rules
│     └─ components/
│        ├─ Nav.jsx            # sticky nav, scroll-spy, mobile menu, theme toggle
│        ├─ Hero.jsx           # headline, stage + code card, robot anchor/poster, marquee mount
│        ├─ robot/
│        │  ├─ createRobot.js       # procedural Three.js model, materials, articulated arms
│        │  ├─ RobotCompanion.jsx   # renderer, GSAP/ScrollTrigger stations, idle + pointer motion
│        │  └─ RobotPoster.jsx      # static SVG fallback / loading placeholder
│        ├─ Marquee.jsx        # seamless toolkit ticker
│        ├─ Magnetic.jsx       # pointer-follow spring wrapper
│        ├─ ScrollProgress.jsx # top progress bar
│        ├─ Reveal.jsx         # whileInView reveal helper (+ shared EASE)
│        ├─ Work.jsx           # section header, stats, bento grid
│        ├─ ProjectCard.jsx    # bento tile with pointer-driven tilt
│        ├─ ProjectModal.jsx   # accessible dialog (React portal)
│        ├─ Covers.jsx         # project covers: screenshots with SVG fallback art
│        ├─ About.jsx          # about + tool groups
│        ├─ Contact.jsx        # direct contact channels (email + socials)
│        ├─ Footer.jsx         # footer brand, back-to-top and social links
│        └─ Icons.jsx          # inline SVG icon set
├─ server/
│  ├─ index.js                 # Express API + static hosting + SPA fallback
│  └─ data/
│     ├─ site.json             # all site copy (edit this)
│     └─ projects.json         # all project entries (edit this)
├─ vite.config.js              # root: client, outDir: ../dist, /api proxy
└─ package.json
```

---

## Editing content

Everything a visitor reads comes from two JSON files. The API reads them on every request with `Cache-Control: no-store`, so in development you only need to refresh the browser; in production no rebuild is needed either.

### `server/data/site.json`

| Field                      | Used for                                                                                                                                                                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `initials`         | Brand text, footer, page title, initials in the logo mark                                                                                                                                                                              |
| `role`                     | Hero meta chip and footer brand line                                                                                                                                                                                                   |
| `availability`             | Green pulse badge in hero, about and contact                                                                                                                                                                                           |
| `heroTitle`, `heroAccent`  | Two lines of the H1 (`Aspiring Full-Stack` / `Developer`)                                                                                                                                                                              |
| `tagline`                  | Hero subline; the words **logic** and **solutions** are auto-tinted with the accent                                                                                                                                                    |
| `heroIntro`                | Short paragraph under the tagline                                                                                                                                                                                                      |
| `toolkit`                  | Items in the scrolling marquee under the hero                                                                                                                                                                                          |
| `about.lead`, `about.body` | About copy                                                                                                                                                                                                                             |
| `about.groups[]`           | Skill cards: `label` + `items[]`. `About.jsx` maps the three shipped labels (`Frontend`, `Backend`, `Databases & tools`) to an icon; all cards share the single accent colour and any other label falls back to it with a sparkle icon |
| `contact.heading/text`     | Contact section copy                                                                                                                                                                                                                   |
| `contact.email`            | `mailto:` link and the copy-to-clipboard button                                                                                                                                                                                        |
| `contact.location`         | Optional meta line with map-pin icon (hidden when empty)                                                                                                                                                                               |
| `socials[]`                | Direct contact channels in the contact card and footer icons: `label`, `url`, `icon` (`github`, `linkedin` or `dribbble`)                                                                                                              |

### `server/data/projects.json`

An array; cards appear in the same order as the array. Each entry:

| Field        | Notes                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`         | Unique key                                                                                                                                                        |
| `title`      | Card and modal heading                                                                                                                                            |
| `kind`       | Small label shown as a pill, e.g. `Full-stack`, `Frontend · PWA`, `Backend`                                                                                       |
| `year`       | Shown on the card/modal as free text (e.g. `Nov 2025`, `Since Nov 2026`); the 4-digit year is extracted to derive the hero and Work `min—max` span                |
| `size`       | Bento span: `featured` (row of two, 3 of 6 columns), `standard` (2 of 6), `wide` (4 of 6, horizontal card on desktop)                                             |
| `cover`      | Key of a cover in `client/src/components/Covers.jsx` (see below)                                                                                                  |
| `image`      | _Optional._ Path to a real screenshot in `client/public/covers/`, e.g. `"/covers/queueless.jpg"`. When set it replaces the SVG cover on the card and in the modal |
| `imageFocus` | _Optional._ CSS `object-position` for the screenshot inside the modal's wide banner (defaults to `center 30%`). Card crops stay centred                           |
| `overview`   | Card paragraph (clamped on the card) and modal intro                                                                                                              |
| `features`   | String array — "Key features" list in the modal                                                                                                                   |
| `stack`      | String array — tech chips (the card shows the first three plus `+n`)                                                                                              |
| `live`       | Live demo URL, or `""`                                                                                                                                            |
| `code`       | GitHub URL, or `""`                                                                                                                                               |

If both `live` and `code` are empty, the modal shows _"Live demo and GitHub links for this project can be shared on request."_ instead of buttons.

**How the bento maps to the grid**

| Viewport             | Grid                          | Tiles                                                                                                                |
| -------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Desktop (`> 980px`)  | 6 columns                     | `featured` = 3, `standard` = 2, `wide` = 4 (horizontal). Current data: 2 featured / 3 standard / 1 wide / 1 standard |
| Tablet (`641–980px`) | 2 columns                     | `featured` and the last tile span both columns as horizontal cards; others pair up; `wide` becomes a portrait tile   |
| Mobile (`≤ 640px`)   | 1 column, every card portrait | all tiles stacked in array order                                                                                     |

The current ordering is designed around the 7 entries as shipped. If you add or remove projects, adjust `size` values so the rows add up to 6 columns on desktop.

### Covers (the artwork)

Each project's default cover is a small hand-coded SVG scene in `client/src/components/Covers.jsx` (`Queueless`, `NotionLite`, `PhoneBackend`, `WeatherApp`, `Northspan`, `CarouselHero`, `ColorPicker`), registered in the `covers` map by key. Unknown `cover` keys fall back to a neutral placeholder.

**To use real screenshots instead:**

1. Drop the image into `client/public/covers/` (webp, jpg or png — webp at ~1600 px wide and under ~300 KB is ideal). Use a 16:10 crop for `featured` cards and 4:3 for `standard` cards.
2. In `server/data/projects.json`, add an `image` field to that project:

```json
{
  "id": "queueless",
  "cover": "queueless",
  "image": "/covers/queueless.webp",
  ...
}
```

`ProjectCover` in `Covers.jsx` renders that file as an `<img class="cover-svg cover-img">` with `object-fit: cover` — on the card (with the same hover zoom and light sweep) and in the modal — and falls back to the SVG when `image` is absent. Keep `cover` in place so the project still has artwork if you remove `image`. Unknown `image` paths simply show the empty cover background, so double-check the file name.

All seven projects currently use real screenshots (`queueless.jpg`, `notion-lite.jpg`, `phonebook.jpg`, `bluehour.jpg`, `northspan.jpg`, `carousel-hero.jpg`, `hueloom.jpg`); the SVG artwork remains as the fallback for each project. Use a 16:10 crop for `featured` cards, 4:3 for `standard` cards and a portrait (≈ 2:3) image for the side-by-side `wide` tile. The modal shows the cover in a wide ~3:1 letterbox, so keep the important part of each screenshot near the centre; add `"imageFocus": "50% 61%"` when the default `center 30%` crop cuts through the headline (as done for Bluehour). `carousel-hero.jpg` is a 760×1118 portrait canvas with the 16:10 capture centred on its own `#F5F8EF` background so the full hero stays readable in the tall `wide` card, while the modal banner crops to the headline. In development the file is picked up immediately; for `npm start` run `npm run build` once so `client/public/covers/` is copied into `dist/covers/`.

The cover boxes have `overflow: hidden`; `cover-svg` handles fill + hover zoom, so crops, hover zoom and the light sweep work the same for SVGs and images.

---

## Contact section

There is **no contact form**. The earlier form only appended submissions to a local `server/data/messages.jsonl` file (it never sent an email), so the form, its `POST /api/contact` endpoint and message storage were removed.

The Contact section now lists direct channels from `site.json`:

- `contact.email` — a `mailto:` row with a copy-to-clipboard button.
- `socials[]` — GitHub and LinkedIn rows in the card, plus icon links in the footer. Add another entry there to show a new channel; the `linkedin` icon is built in (`Icons.jsx`).

No message data is collected, validated or stored by the app.

---

## The companion robot (EM-01)

The robot is a procedural character assembled in `robot/createRobot.js` from Three.js primitives: a porcelain shell, graphite joints, a cobalt accent, a glossy visor with emissive capsule eyes, ear modules, an antenna and two articulated arms (the right index finger extends when pointing). There are no `.glb` files or textures to download.

- **Rendering** — `RobotCompanion.jsx` mounts a transparent fixed canvas (`robot-host`, `pointer-events: none`, `z-index: 20`) above the page background but beneath cards and navigation. It uses `ACESFilmicToneMapping`, a `RoomEnvironment` PMREM for reflections, and caps `devicePixelRatio` (1.5 on small screens, 1.75 on desktop). Rendering pauses while the robot is parked off screen; the ticker runs from `gsap.ticker`.
- **Scroll stations** — on desktop, four GSAP ScrollTrigger timelines (`hero → work → about → contact → exit`, `scrub: 0.65`) blend weighted snapshots of position, scale and tilt, and the pose is mixed from the same weights. The robot slips in from the right during the hero intro, peeks in at the right edge of _Work_ and points left toward the cards, waves beside _About_ and _Contact_, then leaves over the footer before the page bottom. Arm, head and eye motion stay live on top of the scrub, so it reads as a character rather than a pinned graphic.
- **Compact screens** — below `1180px` wide or `560px` tall the robot only lives in the hero (`[data-robot-anchor="hero"]`). It peeks from behind the code card and is drawn as part of the hero, so it scrolls out with the headline and card as you leave; the GSAP station timelines are desktop-only and rendering pauses once it is off screen.
- **Idle & pointer life** — gentle hover, head drift, blinking emissive eyes, antenna wobble and a pointer-following look / lean, all amplitude-limited and damped.
- **Loading & fallback** — the Three.js chunk is loaded with `React.lazy`, so it never blocks first paint. Until it is ready, and permanently when `prefers-reduced-motion: reduce` is set or WebGL fails, `RobotPoster.jsx` shows a matching static SVG in the anchor. At reduced motion the robot component is not mounted at all (no canvas, no GSAP triggers).
- **Tuning** — station positions and scales live in `computeStations()`, the desktop scroll windows in `RANGES` near the top of `RobotCompanion.jsx`; the visual model and palette live in `createRobot.js`. If you change the robot's placement, keep the `.hero-stage` / `.robot-anchor` CSS in `styles.css` in sync.

---

## Motion & accessibility notes

- Interface animation lives in the React components via `motion/react`. **Motion writes inline `transform`/`opacity`**, so avoid adding CSS `transform` animations to motion-controlled elements (`.project`, `.art-code`, `.magnetic`, `.hero-bg`, `.hero-art-wrap`, `.hero-art`). Hover styling on those uses border, shadow, colour and filter instead. The CSS transforms on `.project` are limited to the inner `.cover-svg` and `.project-view` overlays, which Motion does not touch; the card tilt itself is a spring applied by `ProjectCard.jsx`.
- Scroll choreography for the robot uses **GSAP + ScrollTrigger**; its timelines are created in `RobotCompanion.jsx`, rebuilt on resize, and killed along with the WebGL renderer on unmount. Everything else stays in Motion.
- Shared easing curve: `EASE = [0.22, 1, 0.36, 1]` exported from `Reveal.jsx`.
- `MotionConfig reducedMotion="user"` is set in `App.jsx`; components also branch on `useReducedMotion()` to skip initial transforms and exit animations. With reduced motion the 3D companion is replaced by its static poster. `@media (prefers-reduced-motion: reduce)` additionally disables smooth scrolling, CSS animations/transitions and the pulse ring.
- Nav is desktop above **900 px** and collapses to a menu at **≤ 900 px**. `Nav.jsx` and the stylesheet use the same breakpoint; keep them in sync. The robot's own compact breakpoint is **1180 px** wide / **560 px** tall (`RobotCompanion.jsx`); the matching CSS hides the `EM-01 · scroll companion` caption below 1180 px.
- The modal is rendered through `createPortal` on `document.body` (so it is not trapped by section stacking contexts), locks page scroll with `html.modal-open`, traps Tab, closes on Escape, backdrop click and its close button, and returns focus to the card that opened it.
- Theme is stored under the `portfolio-theme` key; the inline script in `client/index.html` applies it before first paint. `<meta name="theme-color">` is kept in sync (`#f7f6f2` light, `#0b0e13` dark).
- The robot canvas is decorative and hidden from assistive tech; the hero's `EM-01 · scroll companion` caption is the only textual hint of it.

---

## Deployment

The app is a standard Node web service:

1. `npm ci` (or `npm install`) and `npm run build` during the build step.
2. `npm start` as the start command; the server listens on `process.env.PORT || 3000` and serves `dist/` plus `/api`.
3. The server is read-only: it only reads `server/data/site.json` and `server/data/projects.json`, so no writable volume is required.
4. `.env` is git-ignored; `dist/` is generated.

Static-only hosts (GitHub Pages, Netlify static) will not run the API unless `/api/*` is redirected to a deployed Express instance; everything else in the site is static.

### API reference

| Method | Route           | Response                                                |
| ------ | --------------- | ------------------------------------------------------- |
| `GET`  | `/api/site`     | Site content object (`Cache-Control: no-store`)         |
| `GET`  | `/api/projects` | Array of project objects, in display order (`no-store`) |
| `*`    | `/api/*`        | `404 { ok: false, error }`                              |
| `GET`  | everything else | `dist/index.html` (SPA fallback) once a build exists    |

---

## Content status — what is real and what is still a placeholder

Current state of the data files:

- **Contact & socials** (`server/data/site.json`): the email is Elena's real address (`nasrinmohaghegh98@gmail.com`), and the GitHub (`https://github.com/nasrinmgh`) and LinkedIn (`https://www.linkedin.com/in/nasrin-mohagheghi/`) links point to her real profiles. The location line was removed from the display (left empty in `site.json`) because no real location has been provided; add `contact.location` when known.
- **Toolkit marquee & About groups** (`site.json`): updated to technologies actually used across the projects (React, JavaScript, HTML5, CSS3, Tailwind CSS, Vite, Node.js, Express.js, REST APIs, PostgreSQL, MongoDB, Firebase Auth, JWT, GSAP, PWA / Workbox, etc.); Figma was removed.
- **QueueLess stack order** (`projects.json`): `Express.js`, `REST APIs`, `PostgreSQL` are listed first so they appear on the card; the full stack follows in the modal.
- **Project screenshots**: all seven projects use real screenshots in `client/public/covers/` (`"image"` in `projects.json`) — QueueLess, Notion Lite, Phone Backend (`phonebook.jpg`), Bluehour, Northspan, Carousel Hero and Hueloom — so the SVG covers are only fallbacks. QueueLess, Notion Lite, Northspan and Hueloom use desktop captures; Bluehour and Carousel Hero use crops of Elena's supplied screenshots (Carousel Hero on a matching cream canvas so the full 16:10 capture fits the tall `wide` card); the Phone Backend card uses the supplied phonebook capture. Modal banners crop to the upper area by default, with `imageFocus` set on Bluehour (`50% 61%`) so both headline lines stay whole.
- **Footer**: the oversized first-name wordmark was removed; the footer now contains the brand block, back-to-top button and bottom bar with social icons.
- **Project details** (`server/data/projects.json`): QueueLess, Notion Lite, Phone Backend (stack + GitHub link), Bluehour, Northspan, Carousel Hero (GitHub link) and Hueloom use Elena's own descriptions, feature lists, stacks and links. Still awaiting real details:
  - **years** — filled from Elena's dates: QueueLess `Since Nov 2026`, Notion Lite `Feb 2026`, Phone Backend `Sep 2026`, Bluehour `Nov 2025`, Northspan `Mar 2026`, Carousel Hero `Mar 2026`, Hueloom `Oct 2025`. The hero line shows `2025—2026` and the Work "Timeline" stat (`2025—2026`) is visible;
  - the **Phone Backend** overview and key features (only its stack and GitHub link are confirmed — the overview currently says details can be shared on request);
  - the **Carousel Hero** overview, key features, stack and category/`kind` (only its GitHub link is confirmed — the card shows a short neutral note and no kind pill);
  - the **Northspan** key features were derived from Elena's tech notes (static multi-page site, localStorage-backed tools, vendored GSAP/Lenis, offline); swap in her own wording if she wants different highlights.
- **Project links**: every project except Phone Backend and Carousel Hero has a live demo; those two only have a GitHub link, so their modals show the "Live demo … can be shared on request" note. QueueLess' title is styled `QueueLess` (repo is `queueless`); Bluehour was previously listed as "Weather App" and Hueloom as "Color Picker" — the project ids keep the old slugs so the covers still resolve.
- **Skill groups and toolkit marquee** (`site.json`): already refreshed with the real project technologies; edit the arrays if Elena wants a different selection or wording.

---

## Credits & licence

Design and code for this portfolio were produced for Elena Mohagheghi. Icons are inline SVGs in `Icons.jsx`; Inter and Space Grotesk are used under the SIL Open Font License. Content and artwork belong to their owner.
