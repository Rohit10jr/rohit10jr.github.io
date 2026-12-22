# rohit10jr.github.io

Personal portfolio for Rohit J, live at <https://rohit10jr.github.io>.

Built with React, TypeScript and Vite. No router library and no CSS framework:
routing is a small hand-written module and styles are one stylesheet.

## Run it

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run format` | Format the code with Prettier |
| `npm run cv:encrypt` | Encrypt the resume (see below) |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/profile.ts` | All the site's copy: hero, projects, open-source list, about |
| `src/data/site.ts` | Site name, URL, and the `SHOW_WRITING` switch |
| `src/routes.ts` | Routes and navigation |
| `src/pages/`, `src/components/` | Pages and their parts |
| `src/styles/main.css` | All styles, light and dark |
| `src/content/posts/` | Blog posts in markdown |
| `vite.config.ts` | Build config, the markdown plugin and the RSS feed |

To change what the site says, edit `profile.ts`. Give a project a `url` only
while its repository is public.

## Writing section

Posts, tags, search and the RSS feed are switched off. Set `SHOW_WRITING` to
`true` in `src/data/site.ts` to bring them back.

## Resume

The resume page is password-protected. The plain HTML lives in
`private/cv.html`, which is gitignored and must never be committed. Only the
encrypted `public/cv.enc` is published.

To update it, edit `private/cv.html` (start from `scripts/cv.example.html`),
then run:

```bash
npm run cv:encrypt
```

Commit the new `public/cv.enc`. Enable the hook that blocks an accidental
commit of `private/` once per clone:

```bash
git config core.hooksPath .githooks
```

## Deploy

Pushing to `master` builds and deploys through
`.github/workflows/pages.yml`. In the repository's Pages settings the source
must stay **GitHub Actions**, not "Deploy from a branch", or the site serves
unbuilt files and shows a blank page.

## Conventions

- Commit messages follow Conventional Commits (`feat:`, `fix:`, `chore:`).
- Commits carry the author's own name. No AI attribution or co-author lines.

`ROADMAP.md` lists planned work.
