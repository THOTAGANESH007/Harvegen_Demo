import connectDB from '@/lib/mongodb'
import Project from '@/models/Project'
import { notFound } from 'next/navigation'
import { FiGithub, FiArrowLeft, FiArrowRight, FiCpu, FiTool } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { Badge, difficultyVariant } from '@/components/ui/badge'
import { Container, Breadcrumbs, EmptyState } from '@/components/ui/page'

export async function generateMetadata(props) {
  const params = await props.params;
  await connectDB()
  const project = await Project.findOne({ slug: params.slug }).lean()
  if (!project) return { title: 'Project Not Found' }
  return {
    title: `${project.title}`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.imageURL ? [project.imageURL] : [],
    },
  }
}

const PROSE =
  'prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-700 prose-code:font-mono prose-pre:bg-ink-950 prose-pre:rounded-xl'

export default async function ProjectDetailPage(props) {
  const params = await props.params;
  await connectDB()
  const project = await Project.findOne({ slug: params.slug }).lean()
  if (!project) notFound()

  const tags = project.tags || []
  const difficulty = project.difficulty || tags.find((t) => ['beginner', 'intermediate', 'advanced'].includes(String(t).toLowerCase()))
  const otherTags = tags.filter((t) => String(t).toLowerCase() !== String(difficulty || '').toLowerCase())

  return (
    <main className="min-h-screen bg-white pb-24 lg:pb-0">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-ink-200 bg-ink-50/60 pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
        <Container className="relative">
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/projects' },
              { label: project.title },
            ]}
          />

          <div className="max-w-3xl">
            {(difficulty || otherTags.length > 0) && (
              <div className="mb-4 flex flex-wrap gap-1.5">
                {difficulty && <Badge variant={difficultyVariant(difficulty)}>{difficulty}</Badge>}
                {otherTags.map((tag, i) => (
                  <Badge key={i} variant="secondary" className="normal-case">{tag}</Badge>
                ))}
              </div>
            )}

            <h1 className="text-4xl font-semibold tracking-tightest text-ink-900 sm:text-5xl">{project.title}</h1>
            {project.description && (
              <p className="mt-4 text-lg leading-relaxed text-ink-600">{project.description}</p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-500">
              {project.mcu && (
                <span className="inline-flex items-center gap-1.5">
                  <FiCpu className="h-4 w-4" aria-hidden />
                  {project.mcu}
                </span>
              )}
              {project.gitHubLink && (
                <Button
                  href={project.gitHubLink}
                  variant="dark"
                  size="sm"
                  icon={<FiGithub className="h-4 w-4" aria-hidden />}
                  className="lg:hidden"
                >
                  View on GitHub
                </Button>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* Content */}
      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="min-w-0">
            {project.imageURL && (
              <div className="mb-12 overflow-hidden rounded-xl border border-ink-200 bg-ink-50 shadow-card">
                <img src={project.imageURL} alt={project.title} className="aspect-[16/9] w-full object-cover" />
              </div>
            )}

            {project.fullContent ? (
              <div className={PROSE}>
                {project.fullContent.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i}>{line.slice(2)}</h1>
                  if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
                  if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
                  if (line.startsWith('- ')) return <li key={i} className="ml-4">{line.slice(2)}</li>
                  if (line === '') return <div key={i} className="h-2" />
                  return <p key={i}>{line}</p>
                })}
              </div>
            ) : (
              <EmptyState
                icon={FiTool}
                title="Full write-up coming soon"
                description="Detailed documentation is being prepared for this project."
              />
            )}

            {/* Navigation */}
            <div className="mt-16 flex items-center justify-between border-t border-ink-200 pt-6">
              <Button href="/projects" variant="ghost" size="sm" icon={<FiArrowLeft className="h-4 w-4" aria-hidden />}>
                Back to projects
              </Button>
              <Button href="/tutorials" variant="ghost" size="sm" iconRight={<FiArrowRight className="h-4 w-4" aria-hidden />}>
                View tutorials
              </Button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-ink-200 bg-white p-5 shadow-card">
              <p className="text-sm font-semibold text-ink-900">Project details</p>
              <dl className="mt-4 space-y-3 text-sm">
                {difficulty && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Difficulty</dt>
                    <dd><Badge variant={difficultyVariant(difficulty)}>{difficulty}</Badge></dd>
                  </div>
                )}
                {project.mcu && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Microcontroller</dt>
                    <dd className="truncate font-medium text-ink-900">{project.mcu}</dd>
                  </div>
                )}
              </dl>
              {otherTags.length > 0 && (
                <div className="mt-5 border-t border-ink-100 pt-4">
                  <p className="mb-2 text-xs font-medium text-ink-500">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {otherTags.map((tag, i) => (
                      <span key={i} className="chip">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
              {project.gitHubLink && (
                <Button
                  href={project.gitHubLink}
                  variant="dark"
                  className="mt-5 w-full"
                  icon={<FiGithub className="h-4 w-4" aria-hidden />}
                >
                  View on GitHub
                </Button>
              )}
              <Button href="/resources" variant="secondary" className="mt-2 w-full">
                Download resources
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  )
}
