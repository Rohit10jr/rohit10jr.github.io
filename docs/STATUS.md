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

Nothing at the moment.

One note for later, not a decision: when QueryN's two repositories are merged,
the frontend's `package.json` is still named `@nao/frontend`.

## Plan: comprehension and cleanup

Run the `react-codebase-walkthrough` skill: it starts the app, then works
config → data → components → pages, recording explanations under `docs/`. That
leaves a file per area to re-read later rather than a one-off answer.

Cleanup is a separate pass afterwards, driven by what the walkthrough finds.
Known candidates:

- Two unmerged local branches, `experiment/404-backdrop` and
  `experiment/404-trajectory`, each holding one abandoned 404 design. They exist
  nowhere else, so deleting them loses those designs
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

Done on 2026-12-22, so not to be re-raised: `vite.config.ts` is type-checked
through `tsconfig.node.json`, which also checks `src/data/site.ts` without DOM
types; `strict` is on and surfaced no errors; Prettier is configured in
`package.json` (`npm run format`, `npm run format:check`) and skips markdown,
`index.html`, `public/` and `private/`; the Pages workflow actions are on their
current majors; `search.ts` uses Fuse's own type and one exported `MIN_QUERY`;
`SITE` is `as const`. `routeItems` was left alone: it is built with a
conditional spread, which `as const` does not suit.
