import { profile } from './profile'

/**
 * The site's own identity, in one place. Everything that needs it reads from
 * here: the document title, the meta description, every route's tab title, and
 * the RSS channel. These facts were previously written out separately in
 * index.html, routes.ts and vite.config.ts, with nothing keeping them in step —
 * changing a tagline left the tab, the search result and the feed each
 * claiming something different, silently.
 *
 * This file must stay plain data: no DOM, no React, no `window`. The build
 * config imports it to fill the HTML placeholders and the RSS channel, so it
 * runs in Node as well as the browser. `tsconfig.node.json` checks it without
 * the DOM types, so browser code here fails the build.
 */
/**
 * The writing section's single switch. While false the site is Home, About
 * and Resume only: the Posts nav item and the home page's Writing section are
 * not rendered, /posts, /tags, /search and everything under them resolve to
 * the 404 page, and the build emits no rss.xml and no feed link in the HTML.
 * The posts themselves stay in src/content/posts untouched.
 *
 * Flip to true once there are a few real posts. Nothing else needs changing.
 */
export const SHOW_WRITING = false

export const SITE = {
  name: profile.name,
  title: `${profile.name} — Engineer`,
  description: `Portfolio for ${profile.name}, an engineer based in ${profile.location}.`,
  url: 'https://rohit10jr.github.io',
  language: 'en',
} as const
