

const variants = {
  default: 'bg-ink-100 text-ink-700 ring-ink-200',
  secondary: 'bg-white text-ink-600 ring-ink-200',
  brand: 'bg-primary-50 text-primary-700 ring-primary-200',
  destructive: 'bg-red-50 text-red-700 ring-red-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-700 ring-amber-200',
  info: 'bg-sky-50 text-sky-700 ring-sky-200',
}

/** Difficulty → badge variant */
export const difficultyVariant = (level = '') =>
  ({ beginner: 'success', intermediate: 'warning', advanced: 'destructive' }[String(level).toLowerCase()] || 'default')

export function Badge({ children, variant = 'default', className, ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${
        variants[variant] || variants.default
      } ${className || ''}`}
      {...props}
    >
      {children}
    </span>
  )
}
