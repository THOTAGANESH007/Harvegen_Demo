import Link from 'next/link'

/** Harvegen chip mark — a stylised microcontroller package. */
export function LogoMark({ className = 'h-7 w-7', inverted = false }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className={inverted ? 'fill-white' : 'fill-ink-900 dark:fill-white'} />
      <g className={inverted ? 'stroke-ink-900' : 'stroke-white dark:stroke-ink-900'} strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M11 6.5v3M16 6.5v3M21 6.5v3M11 22.5v3M16 22.5v3M21 22.5v3M6.5 11h3M6.5 16h3M6.5 21h3M22.5 11h3M22.5 16h3M22.5 21h3" />
        <rect x="9.5" y="9.5" width="13" height="13" rx="2.5" />
      </g>
      <circle cx="16" cy="16" r="2.4" className="fill-primary-400" />
    </svg>
  )
}

export default function Logo({ inverted = false, className = '' }) {
  return (
    <Link href="/" aria-label="Harvegen home" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark inverted={inverted} />
      <span className={`text-[17px] font-semibold tracking-tight ${inverted ? 'text-white' : 'text-ink-900 dark:text-white'}`}>Harvegen</span>
    </Link>
  )
}
