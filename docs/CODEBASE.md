# Codebase walkthrough

*Purpose: a map of the code, built up one group at a time as we read it. Grows
as the walkthrough proceeds. Permanent reference, unlike `STATUS.md`.*

Started 2026-12-20.

## Root files

Everything at the top level of `rohit10jr.github.io`.

| Path | One line |
| --- | --- |
| `index.html` | The only real HTML page; holds `%SITE_TITLE%` placeholders substituted at build time and the `spa-redirect` script that restores deep links |
| `vite.config.ts` | Build config plus the custom `markdown-posts` plugin — turns each post into a JS module, emits `rss.xml`, substitutes the HTML placeholders |
| `package.json` | Dependencies and the four scripts: `dev`, `build` (`tsc && vite build`), `preview`, `cv:encrypt` |
| `package-lock.json` | Exact resolved dependency versions; what `npm ci` installs in CI |
| `tsconfig.json` | TypeScript settings for the whole project — one file, not the usual split app/node pair |
| `.gitignore` | Ignores `node_modules`, `dist`, `assets-source`, `private/` and `docs/` |
| `ROADMAP.md` | Tracked record of site features, what each still needs, and the reasoning behind decisions already made |
| `THIRD_PARTY_NOTICES.md` | Licence attribution for bundled third-party assets, chiefly the self-hosted fonts |
| `src/` | All application code — 38 TypeScript files, 2,292 lines |
| `public/` | Files copied to the build root untouched: `404.html`, favicons, `fonts/`, `assets/`, and the encrypted `cv.enc` |
| `scripts/` | `encrypt-cv.mjs` (the `cv:encrypt` script) and `cv.example.html`, a template for the CV source |
| `private/` | Gitignored plaintext CV source; guarded by the pre-commit hook and never committed |
| `assets-source/` | Gitignored full-size original photos, kept locally; the served copies live in `public/assets` |
| `docs/` | Tracked notes — this walkthrough, plus `STATUS.md` for current state |
| `dist/` | Gitignored build output; what the workflow uploads to Pages |
| `.github/workflows/pages.yml` | Builds on every push to master and publishes `dist/` to GitHub Pages |
| `.githooks/pre-commit` | Blocks committing anything under `private/`; wired up via `core.hooksPath` |
| `node_modules/` | Installed dependencies |
| `.git/` | Git's own storage |

### Worth knowing

The CV is a three-part arrangement: the plaintext lives in `private/`
(gitignored, hook-guarded), `scripts/encrypt-cv.mjs` encrypts it to
`public/cv.enc`, and only that encrypted file is committed and served. The
passphrase is never in the repo.

`public/` and `assets-source/` are easy to confuse: `public/assets` holds the
web-sized images that ship, `assets-source/` the originals that do not.

## Progress

Reading order is config → data → components → pages, CSS and animation treated
lightly by Rohit's instruction.

| Group | Files | Status |
| --- | --- | --- |
| Root map | all top-level entries | covered |
| 1. Boot chain | `index.html`, `main.tsx`, `App.tsx`, `routes.ts` | covered |
| 2. Build pipeline | `vite.config.ts` | covered |
| — | `tsconfig.json` | covered |
| 3. Data layer | `site.ts`, `profile.ts`, `posts.ts`, `search.ts` | covered |
| 4. Shell | `PageLink.tsx`, `Header.tsx`, `Footer.tsx` | covered |
| 5. Pages | all nine, listed below | covered |
| 6. Components | 10 of 19 done, listed below | part |
| 7. Hooks | `useInView.ts`, `useReveal.ts` | |
| — | `src/types/markdown.d.ts` | |
| — | `src/styles/main.css` | light pass only |

**Pages, all covered:** `AboutPage`, `HomePage`, `NotFoundPage`, `PostPage`,
`PostsPage`, `ResumePage`, `SearchPage`, `TagPage`, `TagsPage`.

**Components covered (10):** `PageLink`, `Header`, `Footer`, `TagLink`,
`PostList`, `WorkList`, `ReadingProgress`, `BackToTop`, `PostNav`,
`PrivateResume`.

**Components remaining (9):** `BrandIcon`, `ConnectBlock`, `Hero`,
`NotFoundArt`, `NotFoundBlock`, `OpenSource`, `Rocket`, `RocketMark`,
`SayHello`. Mostly SVG and animation, which Rohit asked to treat lightly.

## Group 1 — the boot chain

**`index.html`** is the only real HTML page. It carries `%SITE_TITLE%` and
`%SITE_DESCRIPTION%`, substituted at build time, and a script that reads
`spa-redirect` out of `sessionStorage` and rewrites the URL before React boots.

That script is one half of the deep-link workaround. Visiting `/posts`
directly finds no such file on GitHub Pages, so `public/404.html` is served; it
stores the path and sends the visitor to `/`, where this script restores it.
Deep links work, at the cost of a visible redirect and an HTTP 404 status.

**`main.tsx`** is ten lines and holds no decisions: find `#root`, create the
React root, render `<App />` inside `StrictMode`, and import `styles/main.css`
— that import is how the CSS enters the build at all. `StrictMode` double-runs
effects in development only, to expose effects that are unsafe to repeat.

**`App.tsx`** is the router, hand-written, no library. Two pieces of state,
`theme` and `route`. `navigate()` calls `pushState` then `setRoute` then
scrolls to top; a `popstate` listener handles the back button by calling
`setRoute` directly, which means back does not scroll to top. Rendering is a
list of `{route === '/x' && <Page />}` conditionals. Because there is no router
context, every page is handed `onNavigate` as a prop.

**`routes.ts`** defines the contract. `RoutePath` is a union that includes the
template literals `` `/posts/${string}` `` and `` `/tags/${string}` ``, so a
mistyped route is a compile error rather than a runtime 404 — that type is what
stands in for a router's safety.

`TITLES` does double duty: it supplies tab titles *and* serves as the list of
valid static routes, via `trimmed in TITLES`. Add a route without a title and
it silently 404s.

`normalizeRoute()` strips a trailing slash, maps `''` and `/index.html` to `/`,
accepts known routes and any non-empty `/posts/` or `/tags/` slug, and sends
everything else to `/404`. It deliberately does not check that the post or tag
*exists* — that would couple routing to content. The page components render the
shared not-found block instead, which is why an unknown tag says "Tag not
found" rather than showing a generic 404.

## Group 2 — `vite.config.ts`

The file's unusual job is teaching Vite to import Markdown. `gray-matter` and
`marked` run here, at build time, so neither reaches the browser — only the
rendered HTML string does.

`parsePost()` is the single parse both the page modules and the RSS feed go
through, so a post cannot mean one thing on the page and another in the feed.
It fails the build on missing `title`/`date`/`summary` or an invalid date. Its
`fail` callback is a parameter because the two callers need different failure
behaviour: `this.error()` inside the Rollup transform, a plain `throw` in the
dev-server path.

`feedPosts()` drops `draft` **and** `placeholder`; the site's own filter in
`data/posts.ts` drops only `draft`. The feed is deliberately stricter, because
it pushes into subscribers' readers.

The plugin's five hooks: `buildStart` clears the cache, `transform` converts
each `.md` into `export default {...}`, `generateBundle` emits `rss.xml`,
`transformIndexHtml` substitutes the placeholders, `configureServer` serves the
feed in dev.

The one real seam: `generateBundle` never runs under `vite dev`, so the feed
would not exist while developing. `configureServer` fills the gap by reading
the posts off disk per request. Two paths to the same feed, kept honest by both
calling `parsePost` and `feedPosts`.

Minor cleanup: the comment at line 205 describes `configureServer` but sits
above `transformIndexHtml`.

## `tsconfig.json`

Type checking only — `noEmit: true`, Vite does the compiling. `npm run build`
is `tsc && vite build`, so a type error blocks the build.

- `module: esnext` + `moduleResolution: bundler` — resolve imports as Vite
  does, not as Node would, which is why extensionless imports and
  `import './styles/main.css'` are legal
- `jsx: "react-jsx"` — JSX compiles to an auto-inserted
  `import { jsxs } from "react/jsx-runtime"` instead of `React.createElement`,
  so `import React` is unnecessary. Combined with `noUnusedLocals` it is an
  *error*: verified, `TS6133: 'React' is declared but its value is never read`.
  Hooks and anything else named in code are still imported normally — zero
  files import React, ten import hooks
- `verbatimModuleSyntax` — why the codebase writes `import { posts, type Post }`
- `allowArbitraryExtensions` — lets `.md` imports resolve, with
  `src/types/markdown.d.ts` declaring their shape

**The unused-variable rules, as measured rather than assumed:**

| Shape | Flagged |
| --- | --- |
| `const plainUnused = 1` | yes |
| `const _plainUnderscore = 2` | **yes** — the underscore does nothing for locals |
| `const { slug, ...rest } = x` | no |
| `const { slug: _slug, ...rest } = x` | no |
| `function f(a, unused)` | yes |
| `function f(a, _unused)` | no — the underscore *does* exempt parameters |

So in `const { slug: _slug, ...module } = post`, what makes it legal is the
`...module` rest element — TypeScript exempts destructured properties that sit
beside a rest, since that is the idiomatic way to omit a key. The underscore is
a note to the reader only. Two different mechanisms that look like one.

## Group 3 — the data layer

### `site.ts`

Seventeen lines holding the site's identity, derived from `profile` so the name
is written once. Only two files import it — `routes.ts` for tab titles, and
`vite.config.ts` for the HTML placeholders and the RSS channel — but it reaches
four outputs from there. It exists because those facts used to be written
separately in `index.html`, `routes.ts` and `vite.config.ts`, where they drifted
silently.

Constraint nobody wrote down: because `vite.config.ts` imports it, this file
must stay plain data. Any DOM, React or `window` reference breaks the build
config at startup, and `vite.config.ts` is not type-checked to catch it.

### `profile.ts`

188 lines, nine consumers, almost no logic — this is where the words live.
`isExternalLink()` is the only function and the most-used export, returning
false only for `mailto:` so mail links get no external marker.

The hero headline is split into five fields because it carries markup: `build`
takes the drawn underline and `hold up.` the accent. Awkward as data, but the
sentence previously lived in the component and disagreed with this file for
weeks.

Two typing styles sit four lines apart: `socialLinks` uses
`satisfies SocialLink[]`, `projects` uses a `: Project[]` annotation.
`satisfies` checks the shape and keeps the inferred literal types; the
annotation widens them. Measured: both reject bad values, missing fields and
extra properties identically, so this is consistency only, with no practical
difference in this codebase.

### `posts.ts`

The browser-side counterpart to the markdown plugin. `PostModule` is typed
`Omit<Post, 'slug'>`, which mirrors the plugin stripping `slug` on the way out
— the slug is derived from the filename instead, so storing it twice is avoided.
The agreement is stated in both files.

`tagSlug()` is the only place a tag becomes a slug, with `|| 'untagged'`
guarding a punctuation-only tag that would otherwise slug to an empty string and
collide. `tags` is an IIFE grouping posts by slug, first spelling winning the
display name, sorted by post count then name.

The site filter here drops `draft` only; the feed filter in `vite.config.ts`
also drops `placeholder`. Different on purpose.

**`eager: true` is the scaling decision.** `import.meta.glob('../content/posts/*.md',
{ eager: true })` inlines every post's rendered HTML into the main bundle, so
every visitor downloads every post body on first load whether or not they open
the blog. Verified 2026-12-20: post text is present in `dist/assets/index-*.js`,
233KB. Harmless at three posts. It is why search needed no separate index file,
and it is the thing to revisit around thirty posts — coupled to the prerendering
work specced under **Better search** in `ROADMAP.md`, which would fix both at
once.

Also note the glob pattern is a plain string, so a typo fails silently with zero
posts rather than erroring.

### `search.ts`

Fuse matches a reduced `SearchDoc`, not the `Post` itself, because a post
carries rendered HTML — searching that would match the `href` inside a link
rather than words a reader can see. `plainText()` strips tags and decodes the
six entities `marked` emits; it is not a general HTML parser because the input
is always our own output.

`tags` is joined into one string rather than left an array, since Fuse scores
arrays per element and a long tag list would dilute a match.

`loadIndex()` does three things at once: it imports Fuse dynamically, which is
what puts it in its own 26KB chunk rather than the main bundle; it builds the
index once; and it caches **the promise rather than the result**, so two quick
keystrokes before the first import resolves cannot start two imports.

Tuning: weights `title` 3, `tags` 2, `summary` 2, `text` 1; `threshold: 0.35`
for typo tolerance; `ignoreLocation: true` because a match in a closing
paragraph is as real as one in the opening line, which also makes `location`
and `distance` inert so they are left unset.

`searchPosts()` returns whole posts, not Fuse's documents, so results render
through the same `PostList` as every other listing. The
`.filter((post): post is Post => Boolean(post))` is a type guard — it drops
`undefined` and narrows the array type at once.

The known limitation is recorded in `ROADMAP.md`: Fuse scores the best single
match per field and never counts occurrences, so a passing mention ranks level
with a post about the subject, and the shorter text then wins on length
normalisation.

## Group 4 — the shell

### `PageLink.tsx`

The hand-written equivalent of React Router's `<Link>`, and the half of the
router that `App.tsx` does not explain. It renders a **real `<a href>`** and
then declines the browser's navigation on a plain left click:
`preventDefault()` followed by `onNavigate(to)`, which pushes history state and
swaps the rendered component without a request.

Keeping a real `href` is the whole design. A `div onClick` would have worked
and silently broken middle-click, Ctrl-click, "copy link address", screen
reader link announcement, crawlers, and any fallback if JavaScript fails — the
`404.html` shim means even a full page load resolves.

The guard clause is the substance: it returns early on `defaultPrevented`, a
non-left button, or Cmd/Ctrl/Shift/Alt, letting the browser do its normal thing
instead. Miss it and Ctrl-clicking the nav navigates in place rather than
opening a tab. It is the most commonly botched part of a hand-rolled router.

`to: RoutePath` is where the template-literal union earns its place: a
non-existent route will not compile, at any of the ten call sites.

Used for internal routes only — ten files use it, nine places use a plain `<a>`
for external links and `#hash` links, which is why `isExternalLink()` lives
separately in `profile.ts`.

### `Header.tsx`

99 lines, around 40 of them two inline SVGs. Renders, in order: the skip link
(`#main`, the first focusable element on every page, hidden until focused), the
logo as a `PageLink` to `/`, the menu mapped from `routeItems`, and the theme
toggle. Both the moon and sun SVGs always render; CSS decides which is visible.

The active item is marked twice on purpose — `aria-current="page"` for
assistive tech, an `active` class for styling — though the condition itself is
written twice too.

There is **no mobile menu**: no hamburger, no open state, no `aria-expanded`.
Responsive behaviour is entirely CSS. The `id="menu"` is not evidence of a
toggle that exists, but of one that used to, before the React rebuild.

**How the theme is decided.** JavaScript holds one word and CSS does the rest:
`App.tsx` keeps `theme` in state, a `useEffect` writes it to
`document.documentElement.dataset.theme`, and `main.css` reads that attribute —
`:root` (line 89) defines the light tokens, `[data-theme="dark"]` (line 132)
overrides them.

Both icons are always rendered because the switch is animated. The hidden one
is `opacity: 0` with `blur(4px)` and `scale(0.25)` rather than `display: none`,
so the two crossfade; you cannot animate between elements if one does not
exist.

The theme is **not stored anywhere** — see `STATUS.md` for the defect and fix.

**The skip link** (`href="#main"`) is the first focusable element on every page,
parked off-screen with `transform: translateY(-180%)` and slid into view by
`.skip-link:focus`. `transform` rather than `display: none` is deliberate: a
hidden element cannot receive focus, which would make it unreachable and
pointless. It saves a keyboard user from tabbing through the whole header on
every page — seven presses down to two. Its target is `<main id="main">` in
`App.tsx`.

### How components get their data

There is a consistent rule here, unwritten until now. Checked across all eight
components that touch `data/`:

- **Reusable list components receive data and import only types or helpers.**
  `WorkList` imports `type Project` and takes `projects`; `PostList` imports
  `formatPostDate` and `type Post` and takes `posts`; `TagLink` and `BrandIcon`
  import types only. This is what keeps them reusable.
- **One-off page blocks import their own data.** `Hero`, `SayHello` and
  `PostNav` each appear once and are tied to specific content, so they read
  `profile` or `posts` directly rather than having it threaded to them.

Importing from `data/profile` is therefore not evidence of a component fetching
its own data — four of those eight imports are types alone. Follow whichever
side a new component belongs to.

`Footer` is the single exception, importing `profile` for its name/role/location
line while also taking `socialLinks` as a prop. Considered 2026-12-20 and
deliberately left alone: three lines, no effect on anyone, and no trigger that
would make it matter later.

### `Footer.tsx`

Name / role / location, then social icons. The conditional spread
`{...(isExternalLink(link.href) && { target: '_blank', rel: 'noreferrer' })}`
adds both attributes or neither, since spreading `false` is a no-op — external
links open in a tab, the `mailto:` does not. `isExternalLink` is called three
times for the same link, once each for the spread, the `aria-label` and the
`title`.

## Group 5 — the pages

All nine are thin. Every one delegates its list to `PostList`, its chips to
`TagLink` and its dead ends to `NotFoundBlock`, which is why none exceeds 70
lines.

| Page | Lines | Does |
| --- | --- | --- |
| `ResumePage` | 10 | A shell around `PrivateResume`; the resume is entirely behind the password gate |
| `NotFoundPage` | 17 | Config only — hands `NotFoundBlock` a label and a link |
| `TagsPage` | 34 | Maps `tags` to `TagLink` chips, with an empty state |
| `TagPage` | 52 | `findTag(slug)` → not-found block, or heading, count and `PostList` |
| `PostsPage` | 47 | Heading, the search/tags/feed icons, `PostList` |
| `AboutPage` | 62 | Photo, paragraphs, GitHub chart, `ConnectBlock` |
| `HomePage` | 44 | Assembly only: `Hero`, work, open source, writing preview, `SayHello` |
| `PostPage` | 69 | `findPost(slug)` → not-found block, or the post |
| `SearchPage` | 135 | The only page with real state |

**The shared guard pattern.** `TagPage` and `PostPage` both do
`const x = find(slug)` then `if (!x) return <NotFoundBlock …/>`. This is the
other half of what `routes.ts` deliberately omits: routing validates a URL's
*shape*, the page validates its *existence*. Both reach the same component,
differing only in label and where "back" points.

**Arrow vocabulary**, consistent everywhere and worth not breaking:
`ArrowUpRight` (↗) only on links leaving the site — `AboutPage`, `OpenSource`,
`WorkList`, always paired with a plain `<a target="_blank">`; `ArrowRight` (→)
for internal navigation, always inside a `PageLink`; `RocketMark` for back to
top. Icon and link type agree at every site.

**`PostPage` details.** `dangerouslySetInnerHTML` on line 51 is the only one in
the codebase and is the point of the markdown pipeline — safe because the HTML
comes from `marked` parsing our own files at build time, and it stops being safe
the moment post content comes from anywhere else.
`<ReadingProgress key={post.slug} />` uses the key deliberately: without it,
navigating post to post reuses the instance and keeps the old scroll progress.
`tag={{ slug: tagSlug(name), name }}` is correct rather than a shortcut, because
`TagLink` declares `tag: Pick<Tag, 'slug' | 'name'>` and the compiler enforces
it both ways.

**`SearchPage`**, the only stateful page. `results` is `Post[] | null`, where
`null` means nothing searched yet and `[]` means searched and found nothing —
they need opposite treatments, so the distinction is load-bearing. Three
effects: autofocus once; URL sync writing `?q=` with `replaceState`, since
`pushState` would make every keystroke a back-button step; and the search
itself, which debounces 120ms, clears its timer on each keystroke, and sets a
`cancelled` flag in cleanup so a slow first search cannot overwrite a later one
once Fuse has loaded. The status line is rendered into
`role="status" aria-live="polite"` because results appearing below an input are
otherwise silent to a screen reader. The `<form>` exists for `role="search"` and
Enter semantics only; `onSubmit` prevents default because results follow typing.

## Group 6 — components (10 of 19)

### `WorkList.tsx`

A numbered `<ol>` where each row is one link, so the whole row is the target
rather than a small anchor inside a card. The map callback uses a block body
because it computes `number` (`String(index + 1).padStart(2, '0')`) and `body`
— a fragment held in a variable because it is rendered in **two** branches.

**It already supports projects with no URL**: line 33 hides the arrow and line
41 renders a plain `div` instead of an `<a>`. So dropping the `url` on the
private repositories needs no code change at all, which is what makes
`url?: string` optional rather than unused.

### `ReadingProgress.tsx`

`(scrollTop / (scrollHeight - clientHeight)) * 100`, guarded against a zero
scroll range — a page that fits the viewport returns `null` rather than showing
a bar stuck at 0%. Exposed as a real `role="progressbar"` with
`aria-valuenow`, so a screen reader can report the percentage. Scroll listener
is `{ passive: true }`, a promise not to call `preventDefault()` that lets the
browser keep scrolling smoothly.

### `BackToTop.tsx`

```ts
if (maxScroll < 320) { setVisible(false); return }
const threshold = Math.min(window.innerHeight * 0.6, maxScroll * 0.4)
```

The comment records a bug already fixed: a fixed fraction of the *viewport* is
unreachable on a page that scrolls less than that, so the button only ever
appeared on the home page. Taking `min()` against 40% of the *available* scroll
makes it reachable anywhere worth having it.

Always in the DOM; `data-visible` and `data-firing` drive the CSS entrance and
exhaust burst. `tabIndex={visible ? 0 : -1}` plus `aria-hidden` keeps it out of
the tab order while invisible. Respects `prefers-reduced-motion` by skipping the
burst and using `behavior: 'auto'`.

### `PostNav.tsx`

`posts` is newest-first, so `index + 1` is **older** and `index - 1` is
**newer**. Labelled by date, not array order: "Previous post" is the older one.
The doc comment notes `steipete.me` labels by array order, which puts "Previous"
on the more recent post — deliberately not copied, because for chronological
content a reader expects previous to mean earlier.

Returns `null` when the slug is not found, and again when there is nothing
either side. The `<span aria-hidden="true" />` placeholder holds the grid column
so a lone "Next" stays pinned right.

### `PrivateResume.tsx`

The only cryptography in the codebase, all of it native `crypto.subtle` with no
dependency. `private/cv.html` → `scripts/encrypt-cv.mjs` → `public/cv.enc`, a
JSON payload of `{ v, iterations, salt, iv, ct }`; only the encrypted file is
committed and the passphrase is never in the repo.

Decryption is three steps: `importKey` turns the typed password into key
material, `deriveKey` stretches it with PBKDF2 (deliberate slowness, making
brute force expensive — `iterations` and `salt` come from the file, so the
encrypting script sets the cost), then `decrypt` with AES-GCM.

**AES-GCM is what makes the UX honest.** It is authenticated encryption, so a
wrong password makes `decrypt` *throw* rather than return plausible rubbish —
which is why the catch can confidently say "Incorrect password" without
inspecting the output.

A four-state machine (`locked | unlocking | unlocked | error`) drives the whole
component, with `unlocked` returning an entirely different tree. Network failure
and decryption failure are reported separately, which matters: conflating them
would blame the password when the server was down. `setPassword('')` on success
so it does not linger in state; `cache: 'no-store'` so the file is never stale.

**It is obscurity, not access control.** `cv.enc` is publicly downloadable and
can be attacked offline indefinitely; PBKDF2's iteration count is the only thing
making that slow. Reasonable for a CV shared with recruiters, but not the same
as a server refusing to serve the file.

## Decision: keep the hand-rolled router

Considered 2026-12-20 and recorded so it is not reopened from scratch.

No router library is installed — the dependencies are `fuse.js`,
`lucide-react`, `react`, `react-dom`. The whole router is about 150 lines
across `App.tsx`, `routes.ts` and `PageLink.tsx`, mapping onto React Router as:
`<Link>` → `PageLink`, `<Routes>` → the conditional list in `App.tsx`,
`useNavigate()` → the threaded `onNavigate` prop, route params →
`postSlug()` / `tagRouteSlug()`.

**Do not add `react-router-dom` as a standalone upgrade.** It costs roughly
20KB gzipped and a dependency, and it would *weaken* type safety: its `to` is a
plain string, while `RoutePath` is a checked union. Nested layouts, route-level
data loading, lazy route splitting and scroll restoration are all unused here.
The one genuine win would be `useNavigate()` removing the prop threading, and
that is a 15-line `NavigateContext` away without any dependency.

**The trigger to watch is prerendering, not routing.** Three separate items —
Pagefind needing per-post HTML, `eager: true` shipping every post body, and
deep links returning HTTP 404 before the JS redirect — all reduce to the same
missing capability: real HTML generated per route at build time. Anything that
provides it (Astro, TanStack Start, Next) brings its own router, so adopting
React Router first would be an intermediate step thrown away. Pick the
framework for prerendering when that becomes worth doing, and take its router
as part of the deal.
