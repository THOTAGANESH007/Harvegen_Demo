'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { FiClock, FiArrowRight, FiBookOpen, FiLayers, FiAlertCircle } from 'react-icons/fi'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Container, PageHeader, Stat, FilterTabs, Pagination, EmptyState, CTASection } from './ui/page'
import { TutorialCardSkeleton } from './ui/skeletons'

/* ─── Helper: sum all article read-times ─────────────────────── */
function calcTotalTime(articles) {
  if (!articles?.length) return null
  let totalMins = 0
  for (const art of articles) {
    if (!art.time) continue
    const lower = art.time.toLowerCase()
    const nums = art.time.match(/\d+/g)
    if (!nums) continue
    if (lower.includes('h')) {
      totalMins += parseInt(nums[0]) * 60 + (nums[1] ? parseInt(nums[1]) : 0)
    } else {
      totalMins += parseInt(nums[0])
    }
  }
  if (!totalMins) return null
  if (totalMins < 60) return `${totalMins} min`
  const h = Math.floor(totalMins / 60)
  const m = totalMins % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

/* ── Dynamic subtitle: "Embedded C, RTOS and AVR Microcontrollers" ── */
function buildSubtitle(courses) {
  if (!courses || courses.length === 0) return 'Practical embedded systems content for every skill level.'
  const names = courses.map(c => c.name)
  if (names.length === 1) return `Explore ${names[0]} — from beginner to advanced.`
  const last = names[names.length - 1]
  const rest = names.slice(0, -1).join(', ')
  return `Covers ${rest} and ${last} — from beginner to advanced.`
}

function Tutorials() {
  const [activeTab, setActiveTab] = useState('')
  const [courses, setCourses] = useState([])
  const [tutorials, setTutorials] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const limit = 9

  useEffect(() => {
    fetch('/api/courses')
      .then(r => r.json())
      .then(json => {
        if (json.success && json.data.length > 0) {
          setCourses(json.data)
          if (!activeTab) setActiveTab(json.data[0].slug)
        }
      })
      .catch(console.error)
  }, [])

  const fetchTutorials = useCallback(async () => {
    if (!activeTab) return
    setLoading(true)
    setError(null)
    try {
      // newest first
      const params = new URLSearchParams({ course: activeTab, page, limit, sort: 'newest' })
      const res = await fetch(`/api/tutorials?${params}`)
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setTutorials(json.data.tutorials || [])
      setTotal(json.data.total || 0)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [activeTab, page])

  useEffect(() => { if (activeTab) fetchTutorials() }, [fetchTutorials, activeTab])

  const totalPages = Math.ceil(total / limit)
  const subtitle = buildSubtitle(courses)

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Tutorials' }]}
        eyebrow="Learning modules"
        title="Embedded systems tutorials"
        description={subtitle}
        aside={
          <div className="flex gap-3">
            <Stat value={courses.length} label="Courses" />
            <Stat value={total || '—'} label="Modules" />
          </div>
        }
      />

      <main className="bg-white py-12 pb-24 sm:py-16">
        <Container>
          {/* Course tab filter */}
          {courses.length > 0 && (
            <FilterTabs
              className="mb-10"
              options={courses.map((course) => ({ value: course.slug, label: course.name }))}
              value={activeTab}
              onChange={(slug) => { setActiveTab(slug); setPage(1) }}
            />
          )}

          {error && (
            <EmptyState
              className="mb-8 border-red-200 bg-red-50/50"
              icon={FiAlertCircle}
              title="Couldn't load tutorials"
              description={error}
              action={<Button onClick={fetchTutorials} variant="secondary" size="sm">Try again</Button>}
            />
          )}

          {/* Module cards grid — 3 col desktop, 2 tablet, 1 mobile */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array(6).fill(0).map((_, i) => <TutorialCardSkeleton key={i} />)
              : tutorials.length === 0
              ? (
                !error && (
                  <EmptyState
                    icon={FiBookOpen}
                    title="No modules in this course yet"
                    description="Content is being added. Check back soon!"
                  />
                )
              )
              : tutorials.map((tut) => {
                const count = tut.articles?.length || 0
                return (
                  <Link
                    href={`/tutorials/${tut.slug}`}
                    key={tut._id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover"
                  >
                    {/* Card image */}
                    <div className="relative aspect-[16/9] shrink-0 overflow-hidden border-b border-ink-200 bg-ink-50">
                      {tut.imageURL ? (
                        <img
                          src={tut.imageURL}
                          alt={tut.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-dots">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-400 shadow-xs">
                            <FiBookOpen className="h-5 w-5" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        <Badge variant="brand">
                          <FiLayers className="h-3 w-3" aria-hidden />
                          {count} {count === 1 ? 'article' : 'articles'}
                        </Badge>
                      </div>
                      <h3 className="line-clamp-2 text-base font-semibold leading-snug text-ink-900">
                        {tut.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-600">
                        {tut.description || 'No description provided.'}
                      </p>
                    </div>

                    {/* Footer row: total time (left) | view (right) */}
                    <div className="flex items-center justify-between border-t border-ink-100 px-5 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs text-ink-500">
                        <FiClock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        {calcTotalTime(tut.articles) ?? '0 min'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:text-primary-700">
                        Start
                        <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                )
              })
            }
          </div>

          {!loading && (
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          )}
        </Container>
      </main>

      <CTASection
        className="pt-0"
        title="Learn by building"
        description="Each tutorial is linked to a real project. Grab the code, fire up your hardware, and start building."
        primary={{ label: 'Browse projects', href: '/projects' }}
        secondary={{ label: 'Get source code', href: '/resources' }}
      />
    </>
  )
}

export default Tutorials
