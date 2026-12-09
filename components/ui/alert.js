import React from 'react'
import { FiCheckCircle, FiInfo, FiAlertTriangle, FiXCircle } from 'react-icons/fi'

const VARIANTS = {
  default: { box: 'bg-white ring-ink-200', icon: 'text-ink-500', Icon: FiInfo },
  success: { box: 'bg-emerald-50 ring-emerald-200', icon: 'text-emerald-600', Icon: FiCheckCircle },
  info: { box: 'bg-primary-50 ring-primary-200', icon: 'text-primary-600', Icon: FiInfo },
  warning: { box: 'bg-amber-50 ring-amber-200', icon: 'text-amber-600', Icon: FiAlertTriangle },
  destructive: { box: 'bg-red-50 ring-red-200', icon: 'text-red-600', Icon: FiXCircle },
}
// Aliases kept for callers that pass these names
VARIANTS.error = VARIANTS.destructive
VARIANTS.danger = VARIANTS.destructive

const Alert = React.forwardRef(({ className = "", variant = "default", children, ...props }, ref) => {
  const v = VARIANTS[variant] || VARIANTS.default
  const Icon = v.Icon

  return (
    <div
      ref={ref}
      role="alert"
      className={`relative flex gap-3 rounded-lg p-4 text-ink-800 ring-1 ring-inset ${v.box} ${className}`}
      {...props}
    >
      <Icon className={`mt-0.5 h-4 w-4 flex-shrink-0 ${v.icon}`} aria-hidden />
      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  )
})
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef(({ className = "", ...props }, ref) => (
  <h5
    ref={ref}
    className={`mb-1 text-sm font-semibold leading-5 text-ink-900 ${className}`}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`text-sm leading-relaxed text-ink-600 ${className}`}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
