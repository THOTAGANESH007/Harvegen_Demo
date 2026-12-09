'use client'

import * as React from 'react'
import { FiInfo } from 'react-icons/fi'

export function HoverCard({ 
  children, 
  content, 
  side = 'top',
  align = 'center',
  className,
  ...props 
}) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div 
      className={`relative ${className || ''}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
      {...props}
    >
      {children}
      
      {isOpen && (
        <div 
          className={`absolute z-50 w-64 rounded-xl border border-ink-200 bg-white p-4 shadow-card-hover animate-fade-in ${
            side === 'top' ? 'bottom-full mb-2' : 
            side === 'bottom' ? 'top-full mt-2' : 
            side === 'left' ? 'right-full mr-2' : 'left-full ml-2'
          } ${
            align === 'start' ? 'left-0' : 
            align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2'
          }`}
        >
          <div className="text-sm leading-relaxed text-ink-600">
            {content}
          </div>
        </div>
      )}
    </div>
  )
}

export function HoverCardTrigger({ children, className, ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 ${className || ''}`}
      {...props}
    >
      {children}
      <FiInfo className="h-4 w-4 text-ink-400" />
    </button>
  )
}

export function HoverCardContent({ children, className, ...props }) {
  return (
    <div className={`text-sm leading-relaxed text-ink-600 ${className || ''}`} {...props}>
      {children}
    </div>
  )
}
