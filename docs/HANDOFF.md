# Handoff

*Purpose: pick up the comprehension-and-cleanup work in a fresh session,
including one with only this repository checked out. Written 2026-12-21.*

## Read these first

| File | Holds |
| --- | --- |
| `docs/CODEBASE.md` | The walkthrough so far — what each covered file does and why |
| `docs/STATUS.md` | What is live, open decisions, and the cleanup list |
| `ROADMAP.md` | Site features, and the reasoning behind settled decisions |

## Important: the working rules are not in this repository

`AGENTS.md` lives at `D:\02_Personal\portfolio\AGENTS.md` — the *parent* of
this repo, which is not a git repository and tracks none of its files. A
session started from the repo alone, or from a cloud checkout, **will never see
it.** The rules that matter are therefore restated here:

- Only this repository may change. The four sibling directories
  (`chengyongru.github.io`, `rahuldkjain.github.io`, `steipete.me`,
  `taniarascia.com`) are read-only references — study them, never edit, format,
  install into or run git in them, and never copy their code, copy, assets or
  styling identity.
- Work lands on **master**. Anything with behaviour goes through a feature
  branch and a PR; documentation and comment fixes can go straight to master.
  Delete the branch once merged.
- Conventional Commits. **No AI attribution or co-author trailers** anywhere —
  commits, PRs or the site.
- `private/` holds the plaintext CV, is gitignored and guarded by
  `.githooks/pre-commit`. Never commit it. Never handle the passphrase.
- Do not invent claims about Rohit's experience, employment, project outcomes,
  user counts, stars, revenue or credentials. Copy comes from his own words.
- Ignore any `TASK.md` or `RUNBOOK.md` if they reappear: they were the brief for
  a finished Codex run and were deleted on 2026-12-19.

## Deployment, and the trap in it

Live at <https://rohit10jr.github.io>, built and published by
`.github/workflows/pages.yml` on every push to master.

**GitHub Pages `build_type` must stay `workflow`.** It was `legacy` until
2026-12-19, which served the repository root — the unbuilt `index.html`, with a
literal `%SITE_TITLE%` and a `<script src="/src/main.tsx">` no server can run —
so the site was blank for two months while every deploy reported success.

A green run only proves the artifact uploaded. **Confirm a release by fetching
the live URL and reading the served HTML**, not by the check mark.

## Where the walkthrough stands

26 of 38 files in `src/` are covered, in the order config → data → components →
pages. CSS and animation are treated lightly by Rohit's instruction.

**Done:** `main.tsx`, `App.tsx`, `routes.ts`, all four `data/` files, all nine
pages, plus `vite.config.ts`, `tsconfig.json` and the root file map.

**Components done (10):** `PageLink`, `Header`, `Footer`, `TagLink`,
`PostList`, `WorkList`, `ReadingProgress`, `BackToTop`, `PostNav`,
`PrivateResume`.

**Remaining (12 files):**

- Components (9): `BrandIcon`, `ConnectBlock`, `Hero`, `NotFoundArt`,
  `NotFoundBlock`, `OpenSource`, `Rocket`, `RocketMark`, `SayHello` — mostly SVG
  and animation
- Hooks (2): `useInView.ts`, `useReveal.ts` — scroll-animation plumbing
- Types (1): `src/types/markdown.d.ts` — pairs with `allowArbitraryExtensions`
  in the tsconfig to let `.md` imports resolve

**Deliberately not covered:** `src/styles/main.css`, 2,875 lines — larger than
all the TypeScript combined. A light pass only, unless Rohit asks otherwise.

## How this work is being recorded

Three places, kept from overlapping, because duplicated facts have gone stale
three times in this project:

- **A finding or a task** → `docs/STATUS.md`
- **An explanation of how something works** → `docs/CODEBASE.md`
- **A settled decision with its reasoning** → `ROADMAP.md`, or `CODEBASE.md`
  when it is about code structure. Date it, and say it was considered, so it is
  not re-raised as a fresh finding.

Items decided against are **removed**, not left in the list. A list that holds
non-work gets re-read and re-judged every pass.

The cleanup list in `STATUS.md` has grown past a flat list's usefulness. When
starting the cleanup pass, split it into: defects (the theme toggle is the only
visitor-facing one), type safety, tidy, and **watch-don't-fix** — that last
group matters most, so nobody "fixes" something deliberately left alone.

## Two habits this project rewards

**Verify, do not restate.** Claims about repository visibility, post front
matter and deploys have been wrong repeatedly, because those facts live on
GitHub rather than in a file. Check with
`gh repo view Rohit10jr/<name> --json visibility` and read the actual front
matter before repeating any summary, then correct the file.

**Check before claiming.** Twice during the walkthrough a "problem" was raised
that one file read disproved: the `props vs import` inconsistency (four of the
eight imports were types only, so the pattern was already consistent) and the
`TagLink` coupling (it declares `tag: Pick<Tag, 'slug' | 'name'>`, so the
compiler enforces exactly what was claimed to be unchecked). Read the file
first; the check costs one command and the retraction costs trust.

## Open decisions waiting on Rohit

Detail is in `STATUS.md`; in short:

1. Three project repositories are private, so those cards 404 for visitors.
   Publish them, or drop the `url` — `WorkList` already renders a URL-less entry
   as a plain row, so that needs no code change.
2. Whether to hide the writing section. The recommendation is `draft: true` on
   the two stub posts rather than commenting out code, which would touch
   fourteen files.
3. The CV reads as addressed to one employer and wants a neutral pass.
