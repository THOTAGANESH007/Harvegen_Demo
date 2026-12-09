'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  FiChevronDown, FiArrowLeft, FiClock, FiBookOpen, FiCheck,
  FiExternalLink, FiLayers, FiChevronRight, FiMenu, FiX, FiCode, FiEdit3, FiFlag, FiLink,
} from 'react-icons/fi'
import { Badge, difficultyVariant } from './badge'

const CodePlayground = dynamic(() => import('./CodePlayground'), { ssr: false })

const slugify = (str = '') =>
  String(str).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/* Small titled panel used for the secondary blocks (prereqs, exercises, links) */
function Panel({ icon: Icon, title, children }) {
  return (
    <section className="rounded-xl border border-ink-200 bg-white p-5 shadow-xs">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-900">
        <Icon className="h-4 w-4 text-ink-400" aria-hidden /> {title}
      </h3>
      {children}
    </section>
  )
}

/* ─── Article content renderer ─────────────────────────────────────────────── */
function ArticleContent({ article, courseName, moduleTitle }) {
  if (!article) return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-400 shadow-xs">
        <FiBookOpen className="h-5 w-5" />
      </div>
      <p className="text-base font-semibold text-ink-900">Select an article to start reading</p>
      <p className="text-sm text-ink-500">Choose a lesson from the sidebar.</p>
    </div>
  )

  const sections = article.sections?.filter(s => s.heading) || []

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-12 px-4 pb-24 pt-8 sm:px-8 lg:px-12 lg:pt-12">
      <article className="min-w-0 max-w-3xl flex-1">
        {/* Header */}
        <header className="border-b border-ink-200 pb-8">
          {(courseName || moduleTitle) && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-ink-500">
              {courseName && <span>{courseName}</span>}
              {courseName && moduleTitle && <FiChevronRight className="h-3.5 w-3.5 text-ink-300" aria-hidden />}
              {moduleTitle && <span className="font-medium text-ink-700">{moduleTitle}</span>}
            </nav>
          )}
          <h1 className="text-3xl font-semibold tracking-tightest text-ink-900 sm:text-4xl">
            {article.title}
          </h1>
          {article.description && (
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{article.description}</p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-500">
            <Badge variant={difficultyVariant(article.difficulty || 'Intermediate')}>
              {article.difficulty || 'Intermediate'}
            </Badge>
            {article.time && (
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="h-3.5 w-3.5" aria-hidden /> {article.time}
              </span>
            )}
          </div>
        </header>

        <div className="mt-8 space-y-10">
          {/* What You'll Learn */}
          {article.whatYoullLearn?.filter(Boolean).length > 0 && (
            <section className="rounded-xl border border-ink-200 bg-ink-50 p-5 sm:p-6">
              <h3 className="mb-4 text-sm font-semibold text-ink-900">What you&apos;ll learn</h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {article.whatYoullLearn.filter(Boolean).map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <FiCheck className="h-3 w-3" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Topics Covered */}
          {article.topicsCovered?.filter(Boolean).length > 0 && (
            <div>
              <h4 className="mb-3 text-xs font-medium text-ink-500">Topics covered</h4>
              <div className="flex flex-wrap gap-1.5">
                {article.topicsCovered.filter(Boolean).map((t, i) => (
                  <span key={i} className="chip">{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* Content Sections — right after Topics Covered */}
          {sections.length > 0 && (
            <div className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-700 prose-code:font-mono prose-pre:bg-ink-950 prose-pre:rounded-xl">
              {sections.map((sec, i) => (
                <section key={i} id={`section-${i}-${slugify(sec.heading)}`} className="scroll-mt-20">
                  <h2>{sec.heading}</h2>
                  <p className="whitespace-pre-line">{sec.description}</p>
                </section>
              ))}
            </div>
          )}

          {/* Code Playgrounds — after Content Sections */}
          {article.codeSections?.length > 0 && (
            <section className="border-t border-ink-200 pt-10">
              <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-ink-900">
                <FiCode className="h-5 w-5 text-ink-400" aria-hidden /> Interactive code lab
              </h2>
              <p className="mb-6 mt-2 text-sm text-ink-600">Modify and run the examples below in your browser.</p>
              <div className="space-y-8">
                {article.codeSections.map((cs, i) => (
                  <CodePlayground key={i} title={cs.title} language={cs.language} initialCode={cs.initialCode} />
                ))}
              </div>
            </section>
          )}

          {/* Practice Exercises */}
          {article.practiceExercises?.filter(Boolean).length > 0 && (
            <Panel icon={FiEdit3} title="Practice exercises">
              <ol className="space-y-2">
                {article.practiceExercises.filter(Boolean).map((ex, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                    <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-ink-200 bg-ink-50 text-[11px] font-semibold tabular-nums text-ink-600">
                      {i + 1}
                    </span>
                    {ex}
                  </li>
                ))}
              </ol>
            </Panel>
          )}

          {/* Prerequisites */}
          {article.prerequisites?.filter(Boolean).length > 0 && (
            <Panel icon={FiFlag} title="Prerequisites">
              <ul className="space-y-1.5">
                {article.prerequisites.filter(Boolean).map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
                    <FiChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          {/* Additional Resources */}
          {article.additionalResources?.filter(r => r.label || r.url).length > 0 && (
            <Panel icon={FiLink} title="Additional resources">
              <ul className="space-y-2">
                {article.additionalResources.filter(r => r.label || r.url).map((r, i) => (
                  <li key={i}>
                    <a href={r.url} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-2 break-all text-sm font-medium text-primary-700 hover:text-primary-800 hover:underline">
                      <FiExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden /> {r.label || r.url}
                    </a>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </article>

      {/* On this page — xl+ */}
      {sections.length > 1 && (
        <aside className="hidden w-56 shrink-0 xl:block">
          <div className="sticky top-8">
            <p className="mb-3 text-xs font-semibold text-ink-900">On this page</p>
            <nav className="flex flex-col border-l border-ink-200">
              {sections.map((sec, i) => (
                <a
                  key={i}
                  href={`#section-${i}-${slugify(sec.heading)}`}
                  className="-ml-px border-l border-transparent py-1 pl-3 text-[13px] leading-snug text-ink-500 transition-colors hover:border-ink-400 hover:text-ink-900"
                >
                  {sec.heading}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      )}
    </div>
  )
}

/* ─── Main docs-style reader ──────────────────────────────────────────────────── */
export default function TutorialReaderPage({ course, allModules, currentModuleSlug, initialArticle }) {
  const [expandedModules, setExpandedModules] = useState({ [currentModuleSlug]: true })
  const [activeArticle, setActiveArticle] = useState(initialArticle)
  const [activeArticleSlug, setActiveArticleSlug] = useState(initialArticle?.slug || '')
  const [loadingArticle, setLoadingArticle] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const loadArticle = useCallback(async (slug) => {
    if (slug === activeArticleSlug) { setSidebarOpen(false); return }
    setLoadingArticle(true)
    setSidebarOpen(false)
    try {
      const res = await fetch(`/api/articles/${slug}`)
      const json = await res.json()
      if (json.success) {
        setActiveArticle(json.data)
        setActiveArticleSlug(slug)
        document.getElementById('reader-content')?.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingArticle(false)
    }
  }, [activeArticleSlug])

  const toggleModule = (slug) => setExpandedModules(p => ({ ...p, [slug]: !p[slug] }))

  const activeModule =
    allModules.find(m => (m.articles || []).some(a => a.slug === activeArticleSlug)) ||
    allModules.find(m => m.slug === currentModuleSlug)

  /* ── Sidebar content ── */
  const sidebarContent = (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Sidebar header */}
      <div className="shrink-0 border-b border-ink-200 px-4 py-4">
        <Link
          href="/tutorials"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900"
        >
          <FiArrowLeft className="h-3.5 w-3.5" /> All tutorials
        </Link>
        <div className="flex items-center gap-2.5 pr-8 lg:pr-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 shadow-xs">
            <FiLayers className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold leading-tight text-ink-900">{course?.name || 'Modules'}</h2>
            <p className="mt-0.5 text-xs text-ink-500">{allModules.length} module{allModules.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      {/* Accordion list */}
      <nav className="flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-4" aria-label="Course modules">
        {allModules.map((mod, idx) => {
          const isCurrentMod = mod.slug === currentModuleSlug
          const isExpanded = !!expandedModules[mod.slug]
          const articles = mod.articles || []

          return (
            <div key={mod._id || idx}>
              <button
                onClick={() => toggleModule(mod.slug)}
                aria-expanded={isExpanded}
                className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-ink-100"
              >
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold tabular-nums ${
                  isCurrentMod ? 'bg-ink-900 text-white' : 'border border-ink-200 bg-white text-ink-500'
                }`}>
                  {idx + 1}
                </span>
                <span className={`flex-1 text-left text-sm leading-snug ${isCurrentMod ? 'font-semibold text-ink-900' : 'font-medium text-ink-700'}`}>
                  {mod.title}
                </span>
                <FiChevronDown className={`h-4 w-4 shrink-0 text-ink-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
              </button>

              {isExpanded && (
                <div className="mb-2 ml-[18px] mt-1 border-l border-ink-200 pl-2">
                  {articles.length === 0 ? (
                    <p className="px-3 py-2 text-xs text-ink-400">No articles yet</p>
                  ) : (
                    articles.map((art, artIdx) => {
                      const isActive = art.slug === activeArticleSlug
                      return (
                        <button
                          key={art._id || artIdx}
                          onClick={() => loadArticle(art.slug)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`relative flex w-full items-center rounded-md px-3 py-1.5 text-left text-[13px] transition-colors ${
                            isActive
                              ? 'bg-white font-medium text-ink-900 shadow-xs ring-1 ring-ink-200'
                              : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
                          }`}
                        >
                          {isActive && <span aria-hidden className="absolute -left-[9px] top-1.5 bottom-1.5 w-0.5 rounded-full bg-primary-600" />}
                          <span className="line-clamp-2 text-left leading-snug">{art.title}</span>
                        </button>
                      )
                    })
                  )}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Page wrapper — sits below the fixed 64px navbar */}
      <div
        className="tutorial-page flex w-full overflow-hidden bg-white"
        style={{ height: 'calc(100vh - 64px)', marginTop: '64px' }}
      >
        {/* ── Sidebar — sticky on desktop, fixed overlay on mobile ── */}
        <aside
          className={`
            fixed lg:sticky top-16 left-0 z-50 lg:z-auto
            w-[280px] sm:w-[300px] flex-shrink-0
            bg-ink-50 border-r border-ink-200
            flex flex-col
            transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0 shadow-card-hover' : '-translate-x-full lg:translate-x-0'}
          `}
          style={{ height: 'calc(100vh - 64px)' }}
        >
          {/* Mobile close button inside sidebar */}
          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
            className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 hover:text-ink-900 lg:hidden"
          >
            <FiX className="h-4 w-4" />
          </button>
          {sidebarContent}
        </aside>

        {/* ── Main Content ── */}
        <main
          id="reader-content"
          className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-white"
        >
          {/* Mobile: Modules toggle bar at top */}
          <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-ink-200 bg-white/90 px-4 py-2.5 backdrop-blur lg:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 text-sm font-medium text-ink-700 shadow-xs transition-colors hover:bg-ink-50"
            >
              <FiMenu className="h-4 w-4" />
              Modules
            </button>
            {activeArticle && (
              <span className="truncate text-sm font-medium text-ink-600">{activeArticle.title}</span>
            )}
          </div>

          {loadingArticle ? (
            <div className="mx-auto w-full max-w-3xl animate-pulse space-y-4 px-4 pt-12 sm:px-8 lg:px-12" aria-busy="true">
              <div className="h-4 w-40 rounded bg-ink-100" />
              <div className="h-9 w-3/4 rounded-lg bg-ink-100" />
              <div className="h-4 w-full rounded bg-ink-100" />
              <div className="h-4 w-5/6 rounded bg-ink-100" />
              <div className="mt-8 h-32 w-full rounded-xl bg-ink-100" />
            </div>
          ) : (
            <ArticleContent article={activeArticle} courseName={course?.name} moduleTitle={activeModule?.title} />
          )}
        </main>
      </div>
    </>
  )
}
