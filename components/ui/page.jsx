import Link from 'next/link'
import { FiChevronRight, FiInbox } from 'react-icons/fi'
import { Button } from './button'

const cx = (...c) => c.filter(Boolean).join(' ')

/** Max-width page container with consistent gutters. */
export function Container({ className, children, size = 'default', ...props }) {
  const max = { default: 'max-w-7xl', narrow: 'max-w-4xl', wide: 'max-w-[1400px]' }[size]
  return (
    <div className={cx('mx-auto w-full px-4 sm:px-6 lg:px-8', max, className)} {...props}>
      {children}
    </div>
  )
}

/** Breadcrumb trail: items = [{ label, href? }] */
export function Breadcrumbs({ items = [], className }) {
  return (
    <nav aria-label="Breadcrumb" className={cx('flex items-center gap-1 text-sm text-ink-500', className)}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <FiChevronRight className="h-3.5 w-3.5 text-ink-300" aria-hidden />}
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-ink-900">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-ink-900" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}

/**
 * Standard header for top-level pages.
 * Sits under the fixed navbar (64px) and uses a faint grid backdrop.
 */
export function PageHeader({ eyebrow, title, description, breadcrumbs, actions, aside, children, className }) {
  return (
    <header className={cx('relative overflow-hidden border-b border-ink-200 bg-ink-50/60 pt-28 pb-12 sm:pt-32 sm:pb-16', className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-primary-400/10 blur-3xl"
      />
      <Container className="relative">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6" />}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl animate-slide-up">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            <h1 className="text-4xl font-semibold tracking-tightest text-ink-900 sm:text-5xl">{title}</h1>
            {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-600">{description}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
        {children}
      </Container>
    </header>
  )
}

/** Heading block used at the top of page sections. */
export function SectionHeading({ eyebrow, title, description, action, align = 'left', className }) {
  const centered = align === 'center'
  return (
    <div
      className={cx(
        'mb-10 flex flex-col gap-4',
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className={cx('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-relaxed text-ink-600 sm:text-lg">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/** Small stat block (value + label). */
export function Stat({ value, label, className }) {
  return (
    <div className={cx('min-w-[96px] rounded-xl border border-ink-200 bg-white px-4 py-3 shadow-xs', className)}>
      <p className="text-2xl font-semibold tracking-tight text-ink-900 tabular-nums">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-ink-500">{label}</p>
    </div>
  )
}

/** Dark call-to-action band used at the bottom of pages. */
export function CTASection({ title, description, primary, secondary, className }) {
  return (
    <section className={cx('py-16 sm:py-24', className)}>
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-ink-950 px-6 py-14 text-center shadow-card-hover sm:px-16 sm:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-radial" />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 -z-10 h-64 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/30 blur-3xl"
          />
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
          {description && <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">{description}</p>}
          {(primary || secondary) && (
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {primary && (
                <Button href={primary.href} variant="inverse" size="lg">
                  {primary.label}
                </Button>
              )}
              {secondary && (
                <Button href={secondary.href} variant="inverse-outline" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

/** Empty / zero state. */
export function EmptyState({ icon: Icon = FiInbox, title, description, action, className }) {
  return (
    <div className={cx('col-span-full flex flex-col items-center rounded-xl border border-dashed border-ink-300 bg-ink-50/50 px-6 py-16 text-center', className)}>
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-400 shadow-xs">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-base font-semibold text-ink-900">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-ink-500">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

/** Segmented filter pills. options = [{ value, label }] */
export function FilterTabs({ options, value, onChange, className }) {
  return (
    <div className={cx('flex flex-wrap gap-2', className)} role="tablist">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cx(
              'h-9 rounded-lg border px-3.5 text-sm font-medium transition-colors',
              active
                ? 'border-ink-900 bg-ink-900 text-white shadow-xs'
                : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:text-ink-900'
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

/** Prev / next pagination. */
export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  return (
    <div className="mt-12 flex items-center justify-between border-t border-ink-200 pt-6">
      <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => onChange(page - 1)}>
        ← Previous
      </Button>
      <span className="text-sm text-ink-500">
        Page <span className="font-medium text-ink-900">{page}</span> of {totalPages}
      </span>
      <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next →
      </Button>
    </div>
  )
}
