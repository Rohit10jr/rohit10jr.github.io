# Status and next steps

*Purpose: what is live right now, what is waiting on a decision from Rohit, and
the plan for work in progress. Temporary by nature — delete sections as they
land.*

Written 2026-12-19, updated 2026-12-20. Companion to `ROADMAP.md`, which tracks
site features and what each one needs.

## What is live

The site is deployed at <https://rohit10jr.github.io> and serves the React
build. Verified on 2026-12-19: built HTML (placeholders substituted), the JS
bundle returns 200, `/rss.xml` returns 200, and a deep link resolves through
the SPA fallback. Re-checked 2026-12-20: still serving the build, Pages
`build_type` still `workflow`.

These notes live in `docs/`, which was gitignored until 2026-12-21 and is now
tracked and public. Nothing private belongs in here.

### How it was broken, so it is not reintroduced

GitHub Pages was set to **deploy from a branch** (`build_type: legacy`,
source `master` at `/`), so it published the repository root instead of the
workflow's `dist/`. Visitors received Vite's unbuilt `index.html` — a literal
`%SITE_TITLE%` and `<script src="/src/main.tsx">`, which no web server can
execute — and saw a blank page.

`.github/workflows/pages.yml` built and uploaded the artifact correctly the
whole time; Pages discarded it. Both the workflow run and the legacy
"pages build and deployment" run reported success, so nothing surfaced the
problem for two months.

The fix was one setting, no code:

```bash
gh api --method PUT repos/Rohit10jr/rohit10jr.github.io/pages -f build_type=workflow
```

**A green deploy only proves the upload worked.** Confirm a release by fetching
the live URL and checking the served HTML, not by the check mark.

### Known limitation

`/posts` and other deep links return HTTP 404 before `public/404.html`
restores the path client-side. Visitors do not notice; crawlers and link
previews may treat those URLs as missing. This is inherent to Pages, which has
no server-side rewrites. It is the one real argument for moving to Vercel, and
not urgent.

## Hosting decision: stay on GitHub Pages

Already working, free, and the repository name `rohit10jr.github.io` is what
grants the apex URL. Vercel would add proper SPA rewrites but cost that URL —
a `*.vercel.app` name, or a purchased domain. Not a trade worth making for a
15-line shim. Revisit only if prerendering is added, which the better-search
work would need anyway.

## Waiting on a decision

1. **Some project repositories are private**, so their cards 404 for visitors.
   Either publish them or drop the `url`. The current list lives in
   `ROADMAP.md` under **Now** and is kept nowhere else — it has gone stale
   three times from being written in more than one place. Verify with
   `gh repo view Rohit10jr/<name> --json visibility` before acting on it.
2. **The CV** (`private/cv.html`, gitignored) reads as addressed to one
   employer, which is wrong for a page anyone with the passphrase can open.

## Project list corrections

Recorded 2026-12-22. Rohit will make these himself in `src/data/profile.ts`;
they are listed so nothing is lost. Each was checked against the repository
named, not recalled.

1. **Rename Dataline to QueryN, and correct the card.** Two things on the live
   card are wrong, checked against `agent-sql-schema` and
   `data-agent-frontend`:
   - `meta` says `FastAPI · React · SQL`. The backend is Django REST Framework
     with LangGraph; there is no FastAPI. Something like
     `Django REST · LangGraph · React` is accurate
   - The description lists Snowflake. The supported sources are PostgreSQL,
     MySQL, SQL Server, SQLite, CSV and Excel (`Connection` type choices in
     `core/models.py`); Snowflake appears only in an error-message example
   - The description covers one agent. There are two: one answers questions
     about a connected database (inspects the schema, runs read-only SQL,
     charts the result), the other designs a schema with its SQL and seed data
     from a description
   - The `url` can stay on `agent-sql-schema`, which is public. The comment
     above the entry about the frontend living in `data-agent-frontend` is
     still true until the two are merged
   - When merging the two repositories, note the frontend's `package.json` is
     still named `@nao/frontend`
2. **Rename JobNext to JobNxt.** One `title` in `profile.ts`, and two mentions
   in `ROADMAP.md` under **Now**.
3. **Remove the RAG Fusion card.** Dropped for now. Its repository is private,
   so this also clears one of the links that 404; take `ragfusion` out of the
   visibility table in `ROADMAP.md` at the same time.
4. **JitLink is not on the site.** If it is added: the repository is private,
   so leave `url` off — `WorkList` renders a URL-less entry as a plain row. Its
   README describes it as a bio page plus DM automation for Instagram creators,
   on Django 5.2 and Django Ninja, PostgreSQL, Celery with Redis, and Meta's
   Graph API, with a React and TypeScript dashboard.
5. **In-progress badges.** As Rohit described them on 2026-12-22: OpenCRM,
   JitLink and QueryN are done (UI updates still going on the first two, and
   QueryN's two repositories still to merge); Job Application Agent and
   NanoClaw are still in progress. On the site only Job Application Agent,
   AI Business Consultant and RAG Fusion carry `placeholder: true`, so NanoClaw
   shows no badge. Decide whether the badges should follow the real state or
   come off.
6. **The open-source list and the CV disagree.** The site lists Django,
   Django REST Framework, Django-CRM, RAGFlow and Google's ADK docs. The CV
   lists DjangoCRM, LangGraph, Django REST Framework and Google's ADK — no
   Django or RAGFlow, and LangGraph instead. Settle which contributions are
   merged and make both say the same.

## Plan: comprehension and cleanup

Run the `react-codebase-walkthrough` skill: it starts the app, then works
config → data → components → pages, recording explanations under `docs/`. That
leaves a file per area to re-read later rather than a one-off answer.

Cleanup is a separate pass afterwards, driven by what the walkthrough finds.
Known candidates:

- Two unmerged local branches, `experiment/404-backdrop` and
  `experiment/404-trajectory`, each holding one abandoned 404 design. They exist
  nowhere else, so deleting them loses those designs
- **`vite.config.ts` is not type-checked.** `tsconfig.json` has
  `"include": ["src"]`, and `npx tsc --noEmit --listFiles` confirms the program
  is 38 files, all under `src/` — the config file is absent. Vite's esbuild
  strips its types without checking them, so the 229-line markdown/RSS plugin
  has no type safety at all. Fixing it is not a one-liner: it imports
  `node:fs` and `node:path`, `@types/node` is not installed, and
  `types: ["vite/client"]` excludes Node types. Needs `@types/node` plus a
  `tsconfig.node.json` referenced from the root config, which is how the Vite
  React-TS template avoids this
- **`src/data/site.ts` must stay free of browser code, and nothing says so.**
  `vite.config.ts` imports it (line 7) to substitute the HTML placeholders and
  build the RSS channel, so a browser-side data file is pulled into Node-side
  build config. It works only because the file is plain data — no DOM, no
  React, no `window`. Add any of those and the build fails at startup, and
  since `vite.config.ts` is not type-checked there is nothing to catch it
  first. Worth a line in the file's own doc comment, which explains why it
  exists but not what it must remain
- **Add Prettier.** Two files are formatted against the house style —
  `src/pages/AboutPage.tsx` and `src/components/OpenSource.tsx` use double-quoted
  imports and trailing semicolons, where the other 36 use single quotes and no
  semicolons. There is no Prettier config and no `prettier` key in
  `package.json`, so nothing enforces either style and this will recur. Adding
  Prettier with `singleQuote: true` and `semi: false` matches the existing
  majority and turns the two outliers into a one-command fix
- **`onNavigate` is threaded by hand through 12 component signatures**
  (74 mentions across `src/`). `Header`, `PostList`, `TagLink`, `PostNav`,
  `NotFoundBlock` and seven pages all declare the prop, and most only pass it
  further down to `PageLink`. That is the cost of a hand-rolled router with no
  context.

  **Not a recommendation yet.** At this size the threading is honest and easy
  to trace, and a context would hide where navigation comes from. The trigger
  to revisit is a new component needing the prop purely to pass it through, or
  a signature changing and having to be edited in a dozen files. The fix then
  is a small `NavigateContext` providing `navigate` from `App.tsx`, which would
  remove the prop from those signatures without changing any behaviour
- **`src/data/search.ts` hand-writes Fuse's type instead of using it.**
  `indexPromise` is declared as
  `Promise<{ search: (query: string) => { item: SearchDoc }[] }>` — a
  structural stand-in that would keep compiling even if Fuse changed its API.
  It is also unnecessary: a type-only import is erased at compile time, which
  `verbatimModuleSyntax` guarantees, so `import type Fuse from 'fuse.js'` plus
  `Promise<Fuse<SearchDoc>>` gives real types while keeping the runtime
  `import('fuse.js')` lazy. Rebuild afterwards to confirm the separate
  `fuse-*.js` chunk is unchanged
- **The minimum query length `2` is written in three places** that must agree
  and nothing keeps them in step: `trimmed.length < 2` in `search.ts`,
  `MIN_QUERY = 2` in `SearchPage.tsx`, and `minMatchCharLength: 2` in the Fuse
  options. Decide where it belongs before moving it — the Fuse option and the
  UI guard are arguably different concerns that happen to share a value
- **Two comments sit above the wrong thing.** `vite.config.ts` line 205
  describes `configureServer` but sits above `transformIndexHtml`;
  `search.ts` lines 57–63 explain why `posts` is the right set to search, a
  point about filtering, but sit above `const bySlug`, which is only a lookup
  map. Both cosmetic
- **The filename-to-slug rule is written twice**, in `vite.config.ts` (`slugOf`,
  using `basename`) and `src/data/posts.ts` line 23
  (`path.split('/').pop()!.replace(/\.md$/, '')`).

  **Do not "fix" this by using `basename` in `posts.ts`.** That comes from
  `node:path`, Vite does not polyfill Node builtins, and `posts.ts` runs in the
  browser — `src/` imports no `node:` modules at all today. The divergence is
  forced by the environment, not a style slip.

  If it is worth unifying, the move is a browser-safe helper both sides call,
  `path.split(/[\\/]/).pop()!.replace(/\.md$/, '')`, handling either separator.
  Precedent exists for the import direction, since `vite.config.ts` already
  imports `src/data/site.ts`. Low value: nothing is broken, and it adds a second
  `src/` → build-config dependency, which the `site.ts` note above says to be
  careful with
- **`as const` on `SITE`, and possibly `routeItems`.** Minor, no bug today.
  Without it, `SITE.url = '...'` compiles and `SITE.language` is typed `string`
  rather than `'en'`; with it, properties become read-only and narrow to their
  literal values. A two-character change. It would earn more in `routeItems`
  (`routes.ts`), where literal types would bind the nav entries to the
  `RoutePath` union more tightly
- **`strict` is not enabled.** `tsconfig.json` sets several individual checks
  (`noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`,
  `noFallthroughCasesInSwitch`) but never `"strict": true`, so
  `strictNullChecks` and `noImplicitAny` are off. Confirm whether that was
  deliberate before changing it; turning it on will surface existing errors
- Every action in `pages.yml` is pinned a major behind or at an older major
  (`checkout@v4`, `setup-node@v4`, `configure-pages@v5`,
  `upload-pages-artifact@v3`, `deploy-pages@v4`). The deploy run warns that
  `deploy-pages@v4` targets the deprecated Node 20 and is being forced onto
  Node 24. Check the current majors and bump them together
