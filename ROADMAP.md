# Roadmap

Planned work, recorded so it is not lost between sessions. Order is rough
priority, not a schedule.

## Now

Nothing is queued here. The last item, making the project links work, was
settled on 2026-12-22 and is recorded below so it is not reopened.

**Project links: an entry has a `url` only while its repository is public.**
Private repositories leave it off and `WorkList` renders a plain row, because a
card without a link is better than a link that 404s. Checked against GitHub on
2026-12-22:

| Visibility | Repositories |
| --- | --- |
| Public, linked | `OpenCRM`, `NanoClaw`, `agent-sql-schema` (QueryN), `AgentSEO`, `ai-business-consultant` |
| Private, no link | `JitLink`, `agent-auto-apply` (Job Application Agent), `jobnxt` (JobNxt) |

Each private entry carries its repository name in a comment in
`src/data/profile.ts`; add the `url` back the day it is published.

The list was also brought into line with the resume the same day: the first
six entries are the resume's six, in the resume's order, and JobNxt and
AI Business Consultant follow as site-only entries. Dataline was renamed
QueryN and its card corrected — the backend is Django REST Framework with
LangGraph, not FastAPI, and Snowflake is not a supported source. JitLink was
added.

Two cards were changed on Rohit's word later that day, not from the
repositories. OpenCRM's tag line names React and TypeScript, though its `main`
branch still held a Vue frontend with the React work on side branches; AgentSEO's
names Stimulus JS in place of Docker, which the repository still ships. Recheck
OpenCRM once the React frontend is merged.

The open-source list follows the resume's order too: Django-CRM and Frappe CRM
first, then the rest. Frappe CRM's pull requests were all still open on
2026-12-22.

`placeholder: true` is a separate question: it marks work still in progress,
not repository visibility, and drives the in-progress badge. No entry carries
it now. Rohit took the badge off Job Application Agent and AI Business
Consultant on 2026-12-22, knowing both are still being built, and will explain
their state if asked. Do not put it back as a correction.

RAG Fusion has been commented out of the list since 2026-12-22: the project is
on hold. The entry is still in `profile.ts`; uncomment it when the work is
finished, and add its `url` only once `ragfusion` is public.

## Next: writing

**The whole section is switched off for now.** Decided 2026-12-21: until a few
real posts exist the site is Home, About and Resume only. `SHOW_WRITING` in
`src/data/site.ts` is the one switch — while false the Posts nav item and the
home page's Writing section are not rendered, `/posts`, `/tags`, `/search` and
everything under them resolve to the 404 page, and the build emits no `rss.xml`
and no feed link. Tags, search and the feed go with it because all three read
from posts. Everything below is still built and comes back by setting the flag
to `true`; nothing else needs changing.

One thing the flag does not do: post bodies are still in the JS bundle, because
the pages are still imported. Nothing links to them, but they are not secret.

**1. Real posts.** One is written and published:
`open-source-is-the-best-source`. Two stubs remain, both marked
`placeholder: true`, which drives the badge in the UI and keeps them out of the
RSS feed — remove that flag once a post is genuinely written:

- `how-i-actually-build-things` — the loop, the tools that survived, the parts
  that are still messy
- `progress-beats-perfection` — shipping a clear increment over polishing
  something nobody has used

Adding a post is one markdown file; the build validates `title`, `date` and
`summary` and fails if any is missing.

**2. Tags.** Done. `/tags` lists every tag with its post count, `/tags/<slug>`
lists that tag's posts, and chips at the foot of each post are how anyone
discovers tags exist. `tagSlug()` in `src/data/posts.ts` folds spelling
variants together, so `Open Source` and `open source` share one page.

The vocabulary is deliberately small: `building`, `learning`, `open source`.
It started as six tags across three posts, each used once, so every tag page
showed the single post you had just come from. Three tags that repeat group
things; six that do not are decoration.

Keep it that way by asking which existing tag fits a new post, not what the
post is about. Add a fourth only when several posts need it, and avoid putting
one tag on every post — a tag that matches everything filters nothing.

A per-tag feed (`/tags/<slug>/rss.xml`) is now cheap to add, since the tag
grouping and the feed generator already exist. Not worth it at this volume.

**3. Search.** Done. `/search` matches titles, tags, summaries and bodies with
Fuse, and keeps the query in the URL so a search is linkable. Fuse is imported
on first use, so it lands in its own 26KB chunk rather than the main bundle.

Two decisions worth not relitigating:

- **No build-time index file.** `posts` comes from an eager `import.meta.glob`,
  so every body is already in the main bundle; a generated `search-index.json`
  would ship a second copy of that text and add a fetch that could fall out of
  step with it. `src/data/search.ts` strips the rendered HTML to plain text
  instead
- **Pagefind was ruled out, not overlooked.** It crawls built HTML, and the
  build emits only `index.html` and `404.html` — this is a client-rendered app,
  so Pagefind would index an empty shell. It becomes an option only if the site
  gains prerendering

The honest limitation: Fuse scores the single best match per field and ignores
how often a term appears, so a passing mention ranks alongside a post that is
about the thing, and the shorter post then wins on Fuse's length
normalisation. Searching `django` today returns the stub above the post with a
Django section in it, because the stub is shorter. Writing the stubs fixes it;
a rule demoting placeholders would only hide it. The replacement is specced
under **Better search** below, deliberately not built yet.

**4. RSS.** Done. `/rss.xml` is emitted by the markdown plugin from the same
parse the pages use, and excludes anything flagged `placeholder` or `draft` —
so it carries the one published post and fills itself as the others become
real. Autodiscovery is declared in `index.html`, and the posts page carries a
visible feed icon beside the heading.

Sensible order was posts → tags → search. Tags and search are both built, which
leaves posts — the one that was always the real work, and the one that makes the
other two worth having.

## Hero illustration

Done. The hero carries an inline SVG rocket, animated with CSS
`stroke-dashoffset` and static under `prefers-reduced-motion`.

**The rocket is the Lander, on a star layer of its own** (2026-12-22). `Hero`
renders `RocketScene`, which puts `StarField` behind the rocket as a separate
layer, so in the dark theme the stars stay put while the rocket lifts on hover
or flies off on launch. Before this they were dots inside the rocket's own SVG
and left with it. Most stars are four-pointed sparks that twinkle, each on its
own range, speed and starting point; a few faint dots change brightness only.

The Lander is a booster with grid fins and landing legs. It was chosen from
five candidates on a temporary `/rocket` workbench, which was removed along
with the four unused drawings once the choice was made; they are in the git
history before that removal if one is ever wanted back.

**The launch, and two things not to reintroduce.** A launch takes 2.6 seconds;
the length is one constant, `LAUNCH_MS` in `Rocket.tsx`, which the CSS reads as
`--rocket-launch`. The legs fold up against the hull as it leaves and come back
down as it settles: each leg is a group rotated about its hinge.

- The climb is a single keyframe segment on one accelerating curve. An extra
  "slow rise" keyframe in the middle made the rocket rise, stall and take off a
  second time
- The jump from above the stage to below it uses `step-end`. Interpolating it
  swept the rocket back down through the frame for a frame or two, which read
  as another launch

On narrow screens the rocket is centred rather than at the left edge. The star
layout keeps the middle of the stage clear for the unfilled hull, so a rocket
at the side would sit on top of the stars.

The back-to-top button and the 404 page use `RocketMark`, a compact rocket
with the older, rounder silhouette.

## Better search

Not now. `/search` works and is enough for three posts; this is what to build
when it stops being enough. Two things are missing, and both are real:

**1. Rank by how often a term appears.** Fuse scores the single best match in a
field and never counts occurrences, so one passing mention ranks level with a
post that is about the thing, and the shorter text then wins on length
normalisation — see the `django` case above. Proper ranking weighs frequency
against document length, which is what every real search engine does.

**2. Show the matching text, with the match highlighted.** Results currently
show each post's summary, which is the same text whatever was searched for. It
should show the sentence the match was found in, with the term marked, so a
result explains itself instead of asking you to open the post to find out why
it matched.

The likely answer is **Pagefind**, which does both out of the box — it ranks on
frequency and returns highlighted excerpts, and `@pagefind/default-ui` renders
them. It is what `steipete.me` uses (`src/pages/search.astro`), themed through
`--pagefind-ui-*` variables.

The blocker is structural, not a preference: Pagefind indexes built HTML, and
this build emits only `index.html` and `404.html`, so there is nothing per-post
for it to crawl. **It needs prerendering first** — each post rendered to its own
HTML file at build time. That is the actual piece of work; adding Pagefind
afterwards is the easy half. Prerendering would also mean posts stop shipping in
the main bundle, which is the thing worth fixing by then anyway.

Cheaper middle option if prerendering stays unattractive: keep Fuse, add
`includeMatches: true`, and build excerpts from the match offsets by hand.
That buys highlighting but not frequency ranking, and the ranking is the half
that actually misorders results.

Trigger for picking this up: ranking still reads wrong once the stub posts are
real, or the archive passes roughly thirty posts.

## Later, unscheduled

- `⌘K` to open search from anywhere, the one thing a modal buys that a page
  does not
