import { useEffect, useState } from 'react'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { findPost, findTag } from './data/posts'
import { profile } from './data/profile'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PostPage } from './pages/PostPage'
import { PostsPage } from './pages/PostsPage'
import { SearchPage } from './pages/SearchPage'
import { TagPage } from './pages/TagPage'
import { TagsPage } from './pages/TagsPage'
import { ResumePage } from './pages/ResumePage'
import { RocketPage } from './pages/RocketPage'
import {
  normalizeRoute,
  postSlug,
  routeTitle,
  tagRouteSlug,
  type RoutePath,
} from './routes'

type Theme = 'light' | 'dark'

// Shared with the pre-paint script in index.html.
const THEME_KEY = 'theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light'
  }

  // The inline script in index.html has already resolved stored choice vs OS
  // preference; trust it so the two can never disagree.
  const stamped = document.documentElement.dataset.theme

  if (stamped === 'light' || stamped === 'dark') {
    return stamped
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const slug = postSlug(route)
  const tagSlugged = tagRouteSlug(route)

  useEffect(() => {
    const post = slug ? findPost(slug) : undefined

    // A slug matching no post renders the not-found block, so the tab should
    // say so rather than falling back to the home page title.
    const tag = tagSlugged ? findTag(tagSlugged) : undefined

    document.title = post
      ? routeTitle(route, post.title)
      : tag
        ? routeTitle(route, `Tagged ${tag.name}`)
        : routeTitle(slug || tagSlugged ? '/404' : route)
  }, [route, slug, tagSlugged])

  useEffect(() => {
    function handlePopState() {
      setRoute(normalizeRoute(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Only an explicit toggle is stored, so a visitor who never touches it keeps
  // following their OS setting.
  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }

    setTheme(next)
  }

  function navigate(path: RoutePath) {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }

    setRoute(path)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  return (
    <>
      <Header
        currentPath={route}
        theme={theme}
        onThemeToggle={toggleTheme}
        onRouteNavigate={navigate}
      />
      <main id="main" className="page-main">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/about' && <AboutPage />}
        {route === '/resume' && <ResumePage />}
        {route === '/posts' && <PostsPage onNavigate={navigate} />}
        {route === '/tags' && <TagsPage onNavigate={navigate} />}
        {route === '/search' && <SearchPage onNavigate={navigate} />}
        {tagSlugged && <TagPage slug={tagSlugged} onNavigate={navigate} />}
        {slug && <PostPage slug={slug} onNavigate={navigate} />}
        {route === '/rocket' && <RocketPage />}
        {route === '/404' && <NotFoundPage onNavigate={navigate} />}
      </main>
      <Footer socialLinks={profile.socialLinks} />
      <BackToTop />
    </>
  )
}
