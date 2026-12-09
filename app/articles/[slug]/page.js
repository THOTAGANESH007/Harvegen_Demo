import connectDB from '@/lib/mongodb'
import Article from '@/models/Article'
import Course from '@/models/Course'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiClock, FiChevronRight, FiChevronDown, FiCheck, FiCode, FiLayers, FiArrowLeft } from 'react-icons/fi'
import { Badge, difficultyVariant } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import CodePlayground from '@/components/ui/CodePlayground'
import FixedPageLayout from '@/components/ui/FixedPageLayout'

export async function generateMetadata(props) {
  const params = await props.params
  await connectDB()
  const article = await Article.findOne({ slug: params.slug }).lean()
  if (!article) return { title: 'Article Not Found' }
  return {
    title: `${article.title}`,
    description: article.description,
    openGraph: { title: article.title, description: article.description },
  }
}

const PROSE =
  'prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-700 prose-code:font-mono prose-pre:bg-ink-950 prose-pre:rounded-xl'

export default async function ArticleDetailPage(props) {
  const params = await props.params
  await connectDB()
  const article = await Article.findOne({ slug: params.slug }).lean()
  if (!article) notFound()

  const courseDoc = await Course.findOne({ slug: article.category }).lean()
  const courseName = courseDoc ? courseDoc.name : article.category

  const relatedArticles = await Article.find({ category: article.category })
    .select('title slug')
    .sort({ createdAt: -1 })
    .limit(10)
    .lean()

  const difficulty = article.difficulty || 'Intermediate'

  return (
    <FixedPageLayout>
      <div
        className="tutorial-page flex flex-row bg-white font-sans text-ink-800"
        style={{ position: 'fixed', top: '64px', left: 0, right: 0, bottom: 0, overflow: 'hidden', zIndex: 1 }}
      >
        <aside
          className="hidden w-72 flex-shrink-0 flex-col overflow-y-auto border-r border-ink-200 bg-ink-50 px-3 py-6 lg:flex"
          style={{ minHeight: 0 }}
        >
          <Link
            href="/tutorials"
            className="mb-5 inline-flex items-center gap-1.5 px-2 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            <FiArrowLeft className="h-3.5 w-3.5" /> All tutorials
          </Link>
          <div className="mb-4 flex items-center gap-2.5 px-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 shadow-xs">
              <FiLayers className="h-4 w-4" />
            </div>
            <span className="truncate text-sm font-semibold text-ink-900">{courseName}</span>
          </div>

          <nav className="flex flex-col gap-0.5" aria-label="Articles in this course">
            {relatedArticles.map((rel) => {
              const isActive = rel.slug === article.slug
              return (
                <Link
                  key={String(rel._id)}
                  href={`/articles/${rel.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-md px-3 py-1.5 text-[13px] leading-snug transition-colors ${
                    isActive
                      ? 'bg-white font-medium text-ink-900 shadow-xs ring-1 ring-ink-200'
                      : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
                  }`}
                >
                  {rel.title}
                </Link>
              )
            })}
          </nav>
        </aside>

        <main
          className="min-w-0 flex-1 overflow-y-auto px-4 pb-24 pt-8 sm:px-8 lg:px-12 lg:pt-12"
          style={{ minHeight: 0 }}
        >
          <div className="mx-auto max-w-3xl">
            {/* Header */}
            <header className="border-b border-ink-200 pb-8">
              <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-ink-500">
                <Link href="/courses" className="transition-colors hover:text-ink-900">Courses</Link>
                <FiChevronRight className="h-3.5 w-3.5 text-ink-300" aria-hidden />
                <span className="font-medium text-ink-900">{courseName}</span>
              </nav>

              <h1 className="text-3xl font-semibold tracking-tightest text-ink-900 sm:text-4xl">
                {article.title}
              </h1>

              {article.description && (
                <p className="mt-4 text-lg leading-relaxed text-ink-600">
                  {article.description}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-500">
                <Badge variant={difficultyVariant(difficulty)}>{difficulty}</Badge>
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="h-3.5 w-3.5" aria-hidden /> {article.time || '15 min'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiLayers className="h-3.5 w-3.5" aria-hidden /> {courseName}
                </span>
              </div>
            </header>

            <details className="group my-8 overflow-hidden rounded-xl border border-ink-200 bg-ink-50 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-sm font-semibold text-ink-900">
                <span className="flex items-center gap-2"><FiLayers className="h-4 w-4 text-ink-400" /> In this course</span>
                <FiChevronDown className="h-4 w-4 text-ink-400 transition-transform group-open:rotate-180" />
              </summary>
              <nav className="flex flex-col gap-0.5 border-t border-ink-200 p-2">
                {relatedArticles.map((rel) => (
                  <Link key={String(rel._id)} href={`/articles/${rel.slug}`}
                    className={`rounded-md px-3 py-1.5 text-sm transition-colors ${rel.slug === article.slug ? 'bg-white font-medium text-ink-900 shadow-xs ring-1 ring-ink-200' : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'}`}>
                    {rel.title}
                  </Link>
                ))}
              </nav>
            </details>

            <div className="mt-8 space-y-10">
              {article.whatYoullLearn?.length > 0 && (
                <section className="rounded-xl border border-ink-200 bg-ink-50 p-5 sm:p-6">
                  <h3 className="mb-4 text-sm font-semibold text-ink-900">What you&apos;ll learn</h3>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {article.whatYoullLearn.map((item, i) => (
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

              {article.topicsCovered?.length > 0 && (
                <div>
                  <h4 className="mb-3 text-xs font-medium text-ink-500">Topics covered</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {article.topicsCovered.map((topic, i) => (
                      <span key={i} className="chip">{topic}</span>
                    ))}
                  </div>
                </div>
              )}

              {article.sections?.length > 0 && (
                <div className={PROSE}>
                  {article.sections.map((sec, idx) => (
                    <section key={idx}>
                      <h2>{sec.heading}</h2>
                      <p className="whitespace-pre-line">{sec.description}</p>
                    </section>
                  ))}
                </div>
              )}

              {article.codeSections?.length > 0 && (
                <section className="border-t border-ink-200 pt-10">
                  <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-ink-900">
                    <FiCode className="h-5 w-5 text-ink-400" aria-hidden /> Interactive code lab
                  </h2>
                  <p className="mb-8 mt-2 max-w-2xl text-sm text-ink-600">
                    Modify and run the examples below using a real C compiler inside your browser.
                  </p>
                  <div className="flex flex-col gap-10">
                    {article.codeSections.map((section, idx) => (
                      <CodePlayground key={idx} title={section.title} language={section.language} initialCode={section.initialCode} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* ── Bottom Nav ── */}
            <div className="mt-16 border-t border-ink-200 pt-6">
              <Button href="/tutorials" variant="secondary" size="sm" icon={<FiArrowLeft className="h-4 w-4" aria-hidden />}>
                Back to all tutorials
              </Button>
            </div>
          </div>
        </main>
      </div>
    </FixedPageLayout>
  )
}
