export type SocialLink = {
  label: string
  href: string
  kind: 'github' | 'linkedin' | 'twitter' | 'email'
}

export type Project = {
  title: string
  description: string
  /** Short right-hand label, e.g. "Django · PostgreSQL". */
  meta: string
  url?: string
  /** Placeholder entries are marked in the UI until the work is public. */
  placeholder?: boolean
}

export const profile = {
  name: 'Rohit J',
  role: 'Software engineer',
  location: 'India',
  /* The headline is split because it carries markup rather than being one
     string: "build" takes the drawn underline, and the closing phrase is set
     in the accent. Keeping the pieces here still beats leaving the sentence in
     the component, which is where it disagreed with this file for weeks. */
  hero: {
    headlineLead: 'I',
    headlineUnderlined: 'build',
    headlineRest: 'products end to end',
    headlineTail: 'that',
    headlineAccent: 'hold up.',
    summary:
      'Software engineer, exploring and building full-stack products and agent systems.',
    summaryLink: 'Say hello.',
  },
  sayHello: {
    lead: 'Say',
    accent: 'hello.',
    availability: 'Have something to build? Let’s build together.',
  },
  aboutImage: {
    src: '/assets/rohit-kedar.webp',
    alt: 'Rohit J at the Kedarkantha summit, above a layer of cloud',
  },
  about: {
    paragraphs: [
      'I’m a software engineer in Chennai, building full-stack products, backend systems and agent-powered workflows.',
      'I build things to understand them, and the exploring is the point. Lately that has meant full-stack products and AI agents, most of them built in the open.',
      'Most of my work is Python and Django, with React and TypeScript on the frontend. I also fix things upstream when I find them, with changes merged into several open-source projects.',
      'Progress beats perfection. I would rather ship a clear increment, take the feedback, and improve from there.',
      'Away from the keyboard it is usually the gym, a long walk, a book or a film. That photo is from the Kedarkantha summit.',
    ],
    githubActivity: {
      chartSrc: 'https://ghchart.rshah.org/Rohit10jr',
      chartAlt: 'Rohit10jr GitHub contribution activity chart',
      body: 'I build what I am curious about and keep most of it open.',
      linkLabel: 'Follow me on GitHub',
      linkHref: 'https://github.com/Rohit10jr',
      linkTail: 'to catch new projects as they land.',
    },
    connect: {
      title: 'Stay connected',
      body: 'Have something to build, or a question about my work? Reach out through any of the links below.',
    },
  },
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/Rohit10jr',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rohit-j/',
      kind: 'linkedin',
    },
    {
      label: 'X',
      href: 'https://x.com/imrohit_jr',
      kind: 'twitter',
    },
    {
      label: 'Email',
      href: 'mailto:rohitjworkspace@gmail.com',
      kind: 'email',
    },
  ] satisfies SocialLink[],
}

export type OpenSourceProject = {
  name: string
  url: string
}

/**
 * Upstream projects with contributed work, merged in all but the case noted
 * below. Links point at the repository, not at a fork here and not at
 * individual pull requests — the section says where the work landed, and
 * GitHub's own activity page carries the detail.
 */
export const openSource = {
  // Ordered the way the resume orders them: the two CRMs, where the fixes are
  // to application code, then the rest by how well known the project is.
  projects: [
    { name: 'Django-CRM', url: 'https://github.com/Django-CRM/Django-CRM' },
    // The one entry whose pull requests were still open when it was added
    // (2026-12-22), which is why the note under the list says "contributed to
    // and merged into" rather than "merged into" alone.
    { name: 'Frappe CRM', url: 'https://github.com/frappe/crm' },
    { name: 'Django', url: 'https://github.com/django/django' },
    {
      name: 'Django REST Framework',
      url: 'https://github.com/encode/django-rest-framework',
    },
    { name: 'LangGraph', url: 'https://github.com/langchain-ai/langgraph' },
    { name: "Google's ADK docs", url: 'https://github.com/google/adk-docs' },
    { name: 'RAGFlow', url: 'https://github.com/infiniflow/ragflow' },
  ] satisfies OpenSourceProject[],
  activityUrl: 'https://github.com/Rohit10jr',
}

// mailto: links open the mail client, not a new tab, and get no external marker.
export function isExternalLink(href: string): boolean {
  return !href.startsWith('mailto:')
}

// An entry carries a `url` only while its repository is public. Private ones
// leave it off, and WorkList then renders a plain row instead of a link that
// would 404 for a visitor. The repository name is kept in a comment on those
// entries so the link can be restored the day it is published.
//
// Private as of 2026-12-22: JitLink, agent-auto-apply, jobnxt. That list is
// dated because it has gone stale before — it lives on GitHub, not here, so
// treat it as a snapshot rather than the truth. Re-check with
// `gh repo view Rohit10jr/<name> --json visibility`, and whenever these links
// change, confirm every one of them still resolves.
//
// `placeholder: true` is separate: it drives the in-progress badge and tracks
// whether the work is done, not whether the repository is visible. No entry
// carries it at the moment: the badges on Job Application Agent and
// AI Business Consultant were taken off on 2026-12-22, by choice, while both
// are still being built. The field and the badge remain for future entries.
//
// The first six are in the same order as the resume, so the two read as one
// story. The entries after them appear on the site only.
export const projects: Project[] = [
  {
    title: 'OpenCRM',
    description:
      'Open-source CRM on Django REST Framework. Multi-tenancy through PostgreSQL row-level security, JWT auth, and a REST surface across leads, accounts, opportunities and invoices.',
    meta: 'Django REST · PostgreSQL · React · TypeScript',
    url: 'https://github.com/Rohit10jr/OpenCRM',
  },
  {
    title: 'NanoClaw',
    description:
      'Ultra-light agent framework with tool execution, memory, multi-channel chat and support for several LLM providers.',
    meta: 'Python · Agents · MCP',
    url: 'https://github.com/Rohit10jr/NanoClaw',
  },
  {
    // Private: Rohit10jr/JitLink.
    title: 'JitLink',
    description:
      'Bio link page and DM automation for Instagram creators: one page for all their links, and rules that reply automatically to comments, DMs, LIVE comments and story replies.',
    meta: 'Django Ninja · Celery · React',
  },
  {
    // Private: Rohit10jr/agent-auto-apply.
    title: 'Job Application Agent',
    description:
      'Agent that reads a profile, finds roles worth applying for, and handles the application on the user’s behalf.',
    meta: 'Agents · Automation',
  },
  {
    // Points at the backend; the frontend lives in data-agent-frontend until
    // the two are merged.
    title: 'QueryN',
    description:
      'Two streaming agents over your data. One answers plain questions about a connected database by reading its schema, running read-only SQL and charting the result; the other designs a schema from a description. Connects to PostgreSQL, MySQL, SQL Server, SQLite, CSV and Excel.',
    meta: 'Django REST · LangGraph · React',
    url: 'https://github.com/Rohit10jr/agent-sql-schema',
  },
  {
    title: 'AgentSEO',
    description: 'Self-hostable tool that plans SEO content and drafts posts.',
    meta: 'Django · Redis · Stimulus JS',
    url: 'https://github.com/Rohit10jr/AgentSEO',
  },
  {
    // Private: Rohit10jr/jobnxt.
    title: 'JobNxt',
    description:
      'Job platform pairing seekers and employers, with OTP auth, resume parsing and semantic matching over pgvector.',
    meta: 'Django · pgvector · React',
  },
  {
    title: 'AI Business Consultant',
    description:
      'Agent system that works an engagement in stages — scoping, discovery, ranked hypotheses, investigation, synthesis and review — with a calibration loop and a guard that keeps client data out of the repository.',
    meta: 'Python · Agents',
    url: 'https://github.com/Rohit10jr/ai-business-consultant',
  },
  // On hold since 2026-12-22, so it is commented out rather than deleted.
  // Uncomment when the work is finished. The repository (ragfusion) was
  // private when this was written, so add the `url` only once it is public.
  // {
  //   title: 'RAG Fusion',
  //   description:
  //     'Retrieval pipeline built around deep document understanding, producing citation-backed answers across mixed formats.',
  //   meta: 'Python · Embeddings · RAG',
  //   url: 'https://github.com/Rohit10jr/ragfusion',
  //   placeholder: true,
  // },
]
