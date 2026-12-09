'use client'


const cx = (...c) => c.filter(Boolean).join(' ')

export function Card({ children, className, interactive = true, ...props }) {
  return (
    <div
      className={cx(
        'group overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card',
        interactive && 'transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div className={cx('p-5 pb-0', className)} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={cx('p-5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className, ...props }) {
  return (
    <div className={cx('border-t border-ink-100 px-5 py-3.5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3 className={cx('mb-1.5 text-base font-semibold text-ink-900 transition-colors group-hover:text-primary-700', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className, ...props }) {
  return (
    <p className={cx('text-sm leading-relaxed text-ink-500', className)} {...props}>
      {children}
    </p>
  )
}
