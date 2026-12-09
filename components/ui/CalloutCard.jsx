import { FiInfo, FiAlertTriangle, FiZap, FiLink } from 'react-icons/fi'

const STYLES = {
  info: {
    container: 'border-primary-500 bg-primary-50/60 dark:bg-primary-950/30',
    title: 'text-primary-800 dark:text-primary-200',
    Icon: FiInfo,
    icon: 'text-primary-600 dark:text-primary-400',
  },
  warning: {
    container: 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30',
    title: 'text-amber-800 dark:text-amber-200',
    Icon: FiAlertTriangle,
    icon: 'text-amber-600 dark:text-amber-400',
  },
  note: {
    container: 'border-ink-400 bg-ink-50 dark:border-ink-600 dark:bg-ink-900/60',
    title: 'text-ink-800 dark:text-ink-100',
    Icon: FiZap,
    icon: 'text-ink-600 dark:text-ink-300',
  },
  resource: {
    container: 'border-violet-500 bg-violet-50/60 dark:bg-violet-950/30',
    title: 'text-violet-800 dark:text-violet-200',
    Icon: FiLink,
    icon: 'text-violet-600 dark:text-violet-400',
  },
}

export default function CalloutCard({ type = 'info', title, children }) {
  const style = STYLES[type] || STYLES.info
  const Icon = style.Icon

  return (
    <div className={`not-prose my-6 flex gap-3 rounded-r-lg border-l-[3px] px-4 py-3.5 ${style.container}`}>
      <Icon className={`mt-0.5 h-4 w-4 flex-shrink-0 ${style.icon}`} aria-hidden />
      <div className="min-w-0 flex-1">
        {title && <p className={`mb-1 text-sm font-semibold ${style.title}`}>{title}</p>}
        <div className="text-[15px] leading-relaxed text-ink-700 dark:text-ink-300 [&>p]:m-0 [&>p+p]:mt-2 [&_a]:font-medium [&_a]:text-primary-600 [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-ink-900/5 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px]">
          {children}
        </div>
      </div>
    </div>
  )
}
