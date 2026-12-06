# Snippets website

Static Astro site for [snippets.ch](https://snippets.ch): homepage,
documentation, news, pricing and legal pages. The published build contains HTML,
CSS, fonts and media, plus small inline scripts for homepage scroll restoration
and first-party analytics. CSS controls themes, animation geometry and timing; a
small compatibility guard synchronizes the note/header docking trigger.
Analytics never controls navigation or animation.

## Development

Requires Node.js **22.23.4 or newer** and **pnpm 10.26.2**.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:64530/. The port is fixed; use `pnpm dev --port 64531` if
it is occupied.

```sh
pnpm build        # build dist/ and validate the output
pnpm check        # validate an existing dist/ without rebuilding
pnpm test         # isolated analytics behavior tests
pnpm preview      # serve dist/ on port 64530
pnpm format       # format source, configuration and documentation
pnpm format:check # check formatting without writing
```

Prettier uses the Astro plugin and formats MDX, CSS, JavaScript, JSON, YAML and
Markdown. Generated files and original media are excluded in `.prettierignore`.
The Astro formatter's whitespace mode matches `compressHTML: false` in
`astro.config.mjs`; keep those settings aligned.

When Astro runs in the background during agent sessions, use `--ignore-lock` to
keep dev/preview in the foreground. Stop background servers with
`pnpm exec astro dev stop` or `pnpm exec astro preview stop`.

## Where to edit

| Location                                        | Purpose                                                  |
| ----------------------------------------------- | -------------------------------------------------------- |
| `src/pages/`, `src/layouts/`, `src/components/` | Routes, layouts, sections and their scoped styles        |
| `src/content/docs/`                             | MDX guides with title, description and draft metadata    |
| `src/content/news/`                             | Article folders with MDX, local components and media     |
| `src/data/doc-navigation.json`                  | Guide grouping and order; include every MDX guide        |
| `src/data/release.json`                         | App version and iPhone App Store URL for download links  |
| `src/styles/`                                   | Shared foundations, themes, prose and reveal effects     |
| `src/lib/styles.js`                             | Stylesheet order for each layout                         |
| `src/scripts/intro-restoration.js`              | Suppresses intro transitions during homepage restoration |
| `media/screenshots/`                            | PNG screenshot sources, discovered automatically         |
| `public/assets/`                                | Published fonts, videos, note atlas and light textures   |
| `public/pricing.json`                           | Pricing data shared by the page and external consumers   |
| `src/pages/news.json.js`                        | Generates the public news feed from published articles   |
| `src/dev/showcase/`                             | Development-only showcase scenes and device mockup       |
| `astro.config.mjs`                              | Domain, port, Markdown, dev routes and sitemap           |
| `scripts/`                                      | Output checks and optional media generation              |

## Local showcase

With `pnpm dev` running, open <http://127.0.0.1:64530/showcase/>. This restores
the original showcase's four mobile scenes and desktop store image, using the
screenshots in `media/screenshots/landing-page/`. Select a scene and switch
mobile previews between 321px and 1284px; previews fit the available screen
width. The desktop scene uses its original 880px layout.

The scene palettes and copy live in `src/dev/showcase/scenes.js`; the layout and
original device frame live beside it. Native radio controls and CSS handle
selection, with no React or browser JavaScript. The page is marked noindex and
does not collect analytics.

`astro.config.mjs` registers `/showcase/` only for the `dev` command. Production
builds and `pnpm preview` have no showcase route, redirect, or sitemap entry.

## CSS organization

Put styles used by one component in its `<style>` block. For example, the hero
screenshot is styled in `src/components/home/Hero.astro`, pricing cards in
`src/components/pricing/Plan.astro`, and the footer in
`src/components/Footer.astro`. Responsive rules and component-specific dark
variants stay beside those base styles.

The remaining stylesheets contain rules shared across components:

| File in `src/styles/` | Purpose                                                       |
| --------------------- | ------------------------------------------------------------- |
| `base.css`            | Font loading and common resets                                |
| `themes.css`          | Light/dark color tokens, theme state and screenshot switching |
| `shared.css`          | Shared typography and section accent colors                   |
| `home.css`            | Homepage layout primitives, buttons and screenshot frames     |
| `content.css`         | Defaults shared by docs, pricing, news and legal pages        |
| `reveal.css`          | Shared content entrances and heading phrase reveals           |
| `prose.css`           | MDX text, code blocks, captions and tables                    |
| `actions.css`         | Pricing actions shared by cards and the closing section       |
| `news-layout.css`     | News grid, page shell and entry color tokens                  |

`src/lib/styles.js` chooses and orders these shared sheets for each layout.
Astro includes the styles of components used by the page automatically.
`scopedStyleStrategy: "where"` limits component selectors without increasing
their specificity, preserving the existing shared overrides.

Use `:global(...)` only for deliberate boundaries: page-level ancestors, output
from a nested component, or MDX passed through a slot. Prose styles remain
global for that reason. The intro's `<style is:global>` block coordinates
several components; it is intentionally shared and is included only on the
homepage. Keep its order and scroll timeline longhands intact.

## How themes work

Every page follows the operating system's light/dark preference through
`prefers-color-scheme` in `src/styles/themes.css`. The media query sets
`color-scheme` and the `--theme` state used by container queries. Color tokens
use `light-dark()`, and screenshot variants respond to the same state.

OS changes apply automatically, including while a page is open. There is no
theme switcher, stored override, or theme JavaScript; any previously saved
preference is ignored. Printing uses the light theme.

## How the animations work

The unfolding note uses a **static WebP sprite sheet**, not an autoplaying
animated WebP. The sibling `snippets-icon` project renders the frames, orders
poses by `bend_fraction` from flat to curled, and builds the atlas and stepped
CSS keyframes locally. It copies only the two finished WebPs and matching CSS
here. `Note.astro` imports the generated `src/styles/note-atlas.css`; no frame
count or grid is hard-coded in the component. The root scroll timeline chooses
the frame, so scrolling backward closes the note again. Once unfolding finishes,
a stepped CSS animation switches the `note-docking` container state. This
triggers a `1200ms` transition that shrinks and moves the opened note into the
header, finishing even if scrolling stops. Crossing back above that threshold
smoothly returns the note to its original position. The centered note is the
default CSS layout, so the first scroll-timeline sample does not trigger a
fly-in on page load. With JavaScript enabled, the lifecycle guard reads the CSS
threshold from the zero-size `.note-scene` and flips a shared state attribute
when scrolling crosses it. Ordinary style changes reliably start transitions on
mobile browsers that skip them during scroll-timeline sampling. The passive
scroll listener only updates state at crossings; geometry is measured on
initialization and resize. The CSS scroll-state animation remains the fallback
when JavaScript is disabled.

`Intro.astro` defines the shared scroll distances and coordinates the intro
copy, header and hero entrance. Unfolding ends and docking is triggered after a
scroll distance of 85% of the small viewport height (`85svh`). Docking uses
elapsed time (`--dock-duration`); the rest of the page still fades and rises
with scrolling between `85svh` and `145svh` (`--intro-end`).

The four main navigation links remain visible at the top right during the intro
(the Menu control does this on mobile). This is their default CSS layout, so
they do not slide into place on initial load. At the same `85svh` threshold, a
stepped CSS animation switches the header's container state. That triggers a
`650ms` transition into the normal header width, opening space for the download
button. The header surface and download button fade in while the links stay
visible; the wordmark appears as the note reaches the header. Scroll position
only triggers this transition; it finishes even if scrolling stops. Scrolling
back above the threshold fades out the controls before smoothly moving the links
back to the right.

On a reload or back/forward return, the browser can restore scrolling after the
initial CSS state has been calculated. `src/scripts/intro-restoration.js` runs
in the homepage's head before styles and temporarily disables transitions only
on the moving note and header elements. On `pageshow`, it waits two animation
frames for restoration and scroll timelines to settle, then restores their CSS
transitions. It also suppresses transitions on `pagehide` for page-cache returns
and prevents smooth anchor scrolling during initialization. It also synchronizes
the docking state before restoring transitions. It does not change scroll
positions or calculate animation progress. With JavaScript disabled, the CSS
interactions still work, but the entrance may replay when restoring a scrolled
page.

`reveal.css` gives content its shared fade-and-rise entrance. View timelines
measure an element entering the viewport. Where supported, timeline triggers let
the entrance finish smoothly after scrolling stops. Headings use a named
container state to reveal phrases with staggered opacity, movement and blur;
scrolling back above the entrance threshold hides the group together.
`Sync.astro` owns the four-card stagger and `Encryption.astro` owns the
individual diagram transitions. Their timings are unchanged by CSS scoping.

Both themes use a plain page background. The opening note, heading reveals,
content entrances and diagram animations remain; there are no decorative
background layers, patterns, textures or background asset-generation steps.

Motion is enabled only inside capability and reduced-motion checks. Without
those features, content stays readable and the static header logo is used. There
are no JavaScript animation libraries or scroll handlers controlling motion.
Analytics observes scroll activity only to refresh its optional visit expiry.

## How the build works

`pnpm build` runs Astro, then `scripts/check.mjs`. Astro renders routes,
components and MDX into static HTML, extracts component CSS, processes imported
screenshots, and copies `public/` unchanged into `dist/`. Styles in Astro
components are a source organization choice; they do not require client-side
JavaScript. Shared stylesheet URLs and generated CSS chunks receive content
hashes for cache invalidation.

The output validator checks local links, assets, anchors, expected routes,
OS-based themes and animation CSS, and rejects browser JavaScript except the
exact homepage restoration guard and analytics script/config. Animation
rendering and encoding happen in the sibling `snippets-icon` project, separately
from website builds. To rebuild from the existing frames and copy the results
here, run from this website's root:

```sh
python3 ../snippets-icon/render-landing-page.py --source renders/landing-page-top-down-50-90
```

Arguments resolve relative to `snippets-icon`. Omit `--source` to render its
current default 101-frame sequence before packaging. Commit the two generated
WebPs and CSS together. The website itself needs no image-processing tools.

## Analytics

[Analytics documentation](docs/analytics.md) explains the events, privacy
boundaries, short-lived visit ID, backend rollout and testing. Configure
collection and the visit-ID feature independently in
`src/lib/analytics-config.js`. The ignored `.env` file supplies the development
endpoint and hostnames through `src/lib/analytics-config.js`. Set
`PUBLIC_ANALYTICS_ENDPOINT` to your collector URL and `PUBLIC_ANALYTICS_HOSTS`
to `127.0.0.1,localhost` to enable local tracking. Production builds run in CI,
where this local file is absent, and use the production configuration. Local
builds also load `.env`, so their previews use the local settings. The backend
contract and app migration notes live in `snippets-supabase/docs/analytics.md`.

## Writing news

Create a folder in `src/content/news/` with an `index.mdx` file inside it. The
folder name becomes the URL: `a-new-idea/index.mdx` is published at
`/news/a-new-idea/`. The News page lists entries newest first and gives the
latest one the featured position. Each article keeps its own components and
media alongside its text:

```text
src/content/news/
  a-new-idea/
    index.mdx
    components/
      CustomFigure.astro
    media/
      example.png
  v0-22-0/
    index.mdx
```

Only `*/index.mdx` files are loaded as articles. A text-only release note needs
just its `index.mdx` file.

```mdx
---
title: "A new idea."
description: "A short introduction shown in the listing and above the article."
date: "2026-11-09"
kind: blog
---

Start writing here.

## A little more detail

Markdown headings, lists, links and images work as usual.
```

- `kind` is `blog`, `announcement`, or `release`; each gets its own label and
  accent color.
- Quote the date and use `YYYY-MM-DD`, or `YYYY-MM-DDTHH:mm:ssZ` for an exact
  UTC time. For example, `2026-12-03T19:00:00Z` is 8 p.m. in Zurich. The feed
  preserves the time for the app’s cut-off checks. Entries are published when
  the site is built; dates control ordering, not scheduled publication.
- `version` is optional for release notes. Quote it, for example `"0.22.0"`.
- `sample: true` adds a visible sample label and a noindex tag. Remove it when
  replacing the examples with real content.
- `draft: true` makes a post visible only in local development (`pnpm dev`),
  with a Draft label, a preview notice, and a noindex tag. Production builds
  exclude its page, listing and related-post cards, and sitemap entry. Drafts
  are always excluded from `/news.json`, including in development. Omit the flag
  or set it to `false` to publish on the next build. The v0.24.0 changelog uses
  this while its entries are fictional; replace them with verified changes
  before publishing.
- An optional `cover` supplies the featured image: `light`, optional `dark`, and
  `alt`. Image paths are relative to the article’s folder and point into its
  `media/` directory, for example `media/tasks-after/light.png`. The news loader
  resolves these to Astro image metadata, so dimensions and optimized WebPs are
  generated automatically. Missing cover images fail the build. Without a cover,
  the feature uses the entry type’s icon.
- Put article-specific images in its `media/` folder. Use Markdown image syntax
  such as `![Description](./media/example.png)`, or import images into a local
  Astro component. The shared `<Callout>` and `<ReleaseHeading>` components are
  available without imports; `<Figure>` is also available for screenshots
  already shared with the docs or homepage.

Shared news components live directly in `src/components/news/`: `PostCard`,
`PostMeta`, and `ReleaseHeading`. Components made for a particular post live in
its `components/` folder and are imported by `index.mdx`, for example
`import LogoStudy from "./components/LogoStudy.astro"`. Keep these out of the
shared route’s `components` mapping.

For example, `src/content/news/snippets-on-the-app-store/` contains the
announcement, its App Store button, logo comparisons and study, note animation,
screenshot comparison, theme gallery, and media. Its
`<ScreenshotComparison before="…" after="…" subject="…" caption="…" />` takes
screenshot folder names such as `editor-before` and `editor-after`, relative to
the article’s `media/` directory. Each contains `light.png` and `dark.png`. The
screenshot comparison stacks on mobile, and images are not clickable.

Images shared with the homepage, such as the theme gallery screenshots, stay in
their existing shared folders.

The iPhone App Store URL is stored as `iosAppStoreUrl` in
`src/data/release.json`. Both homepage download links and `<AppStoreButton />`
in the launch announcement use this shared URL. The component accepts an
optional `href` override for posts that need a different destination.

`src/data/news.js` reads and validates the metadata during the build. The
listing and individual pages are ordinary static HTML; adding a post requires no
new route, build script, or browser JavaScript. The top navigation includes News
throughout the site, including a native disclosure menu on mobile.

`src/pages/news.json.js` generates `/news.json` from the published articles,
newest first. The build writes a static JSON file; there is no runtime server or
separate feed to maintain. Each item has `id` (the article’s folder name),
`title`, `summary` (the post’s description), and `date` (UTC Unix timestamp in
milliseconds). Its article is available at `/news/{id}/`.

## Build constraints

- `pnpm build` checks routes, local links/assets/anchors, heading spacing,
  OS-based themes, dev-page exclusion and the browser-script allowlist.
  `pnpm check` runs this output validator; it is not a TypeScript check or an
  external link checker.
- Keep `/pricing.json` and its existing fields available to external consumers.
  It is copied unchanged from `public/`.
- Preserve the stylesheet order in `src/lib/styles.js`. HTML compression and CSS
  minification are disabled to retain inline spacing and animation timeline
  longhands.
- Themes follow the OS preference using CSS, including when JavaScript is
  disabled.
- Motion is a CSS enhancement with static and reduced-motion fallbacks. After
  changing the note frames, use `snippets-icon/render-landing-page.py` to
  generate and copy the atlas and `src/styles/note-atlas.css` together. Do not
  edit the generated CSS manually. The grid adapts to the frame count;
  incomplete rows are padded with transparency and never used as animation
  frames.

## Media

Keep screenshot PNGs in `media/screenshots/`, using the existing `landing-page/`
and `docs/<guide>/` subfolders. This source directory is intentionally outside
`public/`: Astro copies public files unchanged, while imported PNGs can be
converted during the build. No `static/` folder is needed.

`src/lib/screenshots.js` discovers PNGs recursively with `import.meta.glob`. Add
or replace a PNG, then use `pnpm dev` or `pnpm build`; Astro generates lossless
WebPs and reads their dimensions automatically. There is no separate screenshot
conversion command, import list, or generated image to commit. Only referenced
screenshots are processed, and missing paths fail with a clear error. Generated
image URLs are managed by Astro; reference source names in code.

- Homepage PNGs live in
  `media/screenshots/landing-page/<name>/{light,dark}.png`. The homepage
  dashboard uses
  `media/screenshots/docs/collections/tasks-dashboard/{light,dark}.png`. Use the
  shared `Screenshot` component with a path relative to `media/screenshots/`:

  ```astro
  <Screenshot
    src="landing-page/friday/light.png"
    alt="A Friday journal entry"
  />
  ```

- Documentation PNGs live in `media/screenshots/docs/<guide>/`. `Figure` accepts
  a standalone PNG or a folder containing `light.png` and an optional
  `dark.png`. A folder automatically displays the image for the current theme;
  with only `light.png`, that image appears in both themes:

  ```mdx
  <Figure src="docs/collections/notes-folder" caption="A folder of notes" />
  <Figure
    src="docs/visualizations/interval.png"
    alt="An interval visualization"
  />
  ```

- Videos remain in `public/assets/docs/` and use `/assets/docs/...` URLs.
- `public/assets/note/note-opening.webp`, `public/assets/note/note-open.webp`
  and `src/styles/note-atlas.css` are generated in the sibling `snippets-icon`
  project and copied here. Both themes use this atlas. PNG masters and manifests
  remain in that project's `renders/` directory; the website's earlier Porcelain
  and Carbon source folders are preserved there under
  `renders/archived-landing-page-sources/`. No raw animation frames are needed
  in this repository.
- `media/reference/porcelain-theme.txt` is the screenshot theme and the basis
  for the light website palette. Warm neutral surfaces and subtle screenshot
  edges keep the product's colors in focus; blue is reserved for actions and
  links, with red/green used for the privacy comparison. Website colors live in
  `src/styles/themes.css` and the relevant component styles. Screenshot artwork
  is not recolored or filtered. The earlier Prism experiment is retained
  alongside the current reference.

Normal site builds need no external image commands. Keep screenshot originals
under `media/` and let Astro generate their published derivatives in `dist/`.
Avoid committing temporary renders or duplicate exports.

## Publishing

The GitHub workflow installs with the frozen lockfile, checks formatting and
builds the site. Successful runs on `main` publish `dist/` to `gh-pages`; pull
requests and the configured development branches only validate. The domain
`snippets.ch` is configured in Astro and `public/CNAME`.
