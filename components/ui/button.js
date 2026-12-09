'use client'

import * as React from 'react'
import Link from 'next/link'
import { FiDownload, FiArrowRight, FiGithub, FiFileText } from 'react-icons/fi'

const iconMap = {
  download: FiDownload,
  arrowRight: FiArrowRight,
  github: FiGithub,
  fileText: FiFileText,
}

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

export const buttonVariants = {
  default: 'bg-primary-600 text-white shadow-xs hover:bg-primary-700',
  primary: 'bg-primary-600 text-white shadow-xs hover:bg-primary-700',
  dark: 'bg-ink-900 text-white shadow-xs hover:bg-ink-800',
  secondary: 'border border-ink-200 bg-white text-ink-800 shadow-xs hover:bg-ink-50 hover:border-ink-300',
  outline: 'border border-ink-200 bg-white text-ink-800 shadow-xs hover:bg-ink-50 hover:border-ink-300',
  ghost: 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
  link: 'text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline px-0 py-0',
  destructive: 'bg-red-600 text-white shadow-xs hover:bg-red-700',
  inverse: 'bg-white text-ink-900 shadow-xs hover:bg-ink-100',
  'inverse-outline': 'border border-white/20 bg-white/5 text-white hover:bg-white/10',
}

export const buttonSizes = {
  default: 'h-10 px-4 text-sm',
  sm: 'h-8 px-3 text-[13px]',
  lg: 'h-11 px-5 text-[15px]',
  xl: 'h-12 px-6 text-base',
  icon: 'h-9 w-9 p-0',
}

export function buttonClasses({ variant = 'default', size = 'default', className } = {}) {
  return [base, buttonVariants[variant] || buttonVariants.default, buttonSizes[size] || buttonSizes.default, className]
    .filter(Boolean)
    .join(' ')
}

/**
 * Button — renders a Next.js <Link> when `href` is given, otherwise a <button>.
 */
export const Button = React.forwardRef(function Button(
  { children, variant = 'default', size = 'default', className, icon, iconRight, href, target, rel, type, ...props },
  ref
) {
  const IconLeft = typeof icon === 'string' ? iconMap[icon] : null
  const classes = buttonClasses({ variant, size, className })
  const content = (
    <>
      {IconLeft ? <IconLeft className="h-4 w-4" aria-hidden /> : React.isValidElement(icon) ? icon : null}
      {children}
      {iconRight}
    </>
  )

  if (href) {
    const external = /^https?:\/\//.test(href) || target === '_blank' || target === 'blank'
    if (external) {
      return (
        <a ref={ref} href={href} target="_blank" rel={rel || 'noopener noreferrer'} className={classes} {...props}>
          {content}
        </a>
      )
    }
    return (
      <Link ref={ref} href={href} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {content}
    </button>
  )
})

export function ButtonGroup({ children, className, ...props }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className || ''}`} {...props}>
      {children}
    </div>
  )
}
