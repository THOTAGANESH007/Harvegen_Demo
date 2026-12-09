'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { FiGlobe, FiCpu, FiRadio, FiLayers, FiTarget, FiZap, FiGithub, FiArrowRight, FiAlertCircle } from 'react-icons/fi'
import { Button } from './ui/button'
import { Badge, difficultyVariant } from './ui/badge'
import { Container, PageHeader, Stat, FilterTabs, Pagination, EmptyState, CTASection } from './ui/page'
import { ProjectCardSkeleton } from './ui/skeletons'

// Icon mapping by mcu/tag keyword
const getIcon = (tags = []) => {
  const t = tags.join(' ').toLowerCase()
  if (t.includes('iot')) return FiGlobe
  if (t.includes('rtos') || t.includes('freertos')) return FiLayers
  if (t.includes('uart') || t.includes('spi') || t.includes('i2c')) return FiRadio
  if (t.includes('advanced')) return FiTarget
  return FiZap
}

const FILTERS = ['all', 'beginner', 'intermediate', 'advanced', 'iot', 'stm32', 'lpc', 'arduino']
const FILTER_LABELS = { all: 'All', iot: 'IoT', stm32: 'STM32', lpc: 'LPC' }
const FILTER_OPTIONS = FILTERS.map((f) => ({ value: f, label: FILTER_LABELS[f] || f.charAt(0).toUpperCase() + f.slice(1) }))

function Projects() {
  const [projects, setProjects] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 9

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ page, limit })
      // difficulty filter
      if (['beginner', 'intermediate', 'advanced'].includes(filter)) {
        params.set('difficulty', filter)
      } else if (filter !== 'all') {
        // tag-based filter via search
        params.set('q', filter)
      }
      const res = await fetch(`/api/projects?${params}`)
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setProjects(json.data.projects || [])
      setTotal(json.data.total || 0)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filter, page])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const totalPages = Math.ceil(total / limit)

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
        eyebrow="Build real systems"
        title="Embedded projects"
        description="Real-world projects with full source code, schematics, and step-by-step explanations."
        aside={total > 0 ? <Stat value={total} label="Projects" /> : null}
      />

      <main className="bg-white py-12 pb-24 sm:py-16">
        <Container>
          <FilterTabs
            className="mb-10"
            options={FILTER_OPTIONS}
            value={filter}
            onChange={(f) => { setFilter(f); setPage(1) }}
          />

          {/* Error */}
          {error && (
            <EmptyState
              className="mb-8 border-red-200 bg-red-50/50"
              icon={FiAlertCircle}
              title="Couldn't load projects"
              description={error}
              action={<Button onClick={fetchProjects} variant="secondary" size="sm">Try again</Button>}
            />
          )}

          {/* Projects Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array(6).fill(0).map((_, i) => <ProjectCardSkeleton key={i} />)
              : projects.length === 0
              ? (
                !error && (
                  <EmptyState
                    title="No projects found"
                    description="Try a different filter or check back later."
                  />
                )
              )
              : projects.map((proj) => {
                const Icon = getIcon(proj.tags)
                return (
                  <article
                    key={proj._id}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-200 bg-ink-50">
                      {proj.imageURL ? (
                        <img
                          src={proj.imageURL}
                          alt={proj.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-dots">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-400 shadow-xs">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      {(proj.difficulty || proj.tags?.length > 0) && (
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {proj.difficulty && (
                            <Badge variant={difficultyVariant(proj.difficulty)}>{proj.difficulty}</Badge>
                          )}
                          {(proj.tags || [])
                            .filter((tag) => String(tag).toLowerCase() !== String(proj.difficulty || '').toLowerCase())
                            .slice(0, 3)
                            .map((tag, j) => (
                              <Badge key={j} variant="secondary" className="normal-case">
                                {tag}
                              </Badge>
                            ))}
                        </div>
                      )}
                      <h3 className="text-base font-semibold text-ink-900">
                        <Link href={`/projects/${proj.slug}`} className="after:absolute after:inset-0 focus:outline-none">
                          {proj.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-600">{proj.description}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-ink-100 px-5 py-3.5">
                      <span className="flex min-w-0 items-center gap-1.5 text-xs text-ink-500">
                        {proj.mcu && (
                          <>
                            <FiCpu className="h-3.5 w-3.5 shrink-0" aria-hidden />
                            <span className="truncate">{proj.mcu}</span>
                          </>
                        )}
                      </span>
                      <div className="flex shrink-0 items-center gap-3">
                        {proj.gitHubLink && (
                          <a
                            href={proj.gitHubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${proj.title} on GitHub`}
                            className="relative z-10 inline-flex items-center gap-1 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900"
                          >
                            <FiGithub className="h-3.5 w-3.5" aria-hidden />
                            GitHub
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 transition-colors group-hover:text-primary-700">
                          View
                          <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </div>
                    </div>
                  </article>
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
        title="Download the source code"
        description="Get full project code, circuit schematics, and component lists for free."
        primary={{ label: 'Download code', href: '/resources' }}
        secondary={{ label: 'Read tutorials', href: '/tutorials' }}
      />
    </>
  )
}

export default Projects
