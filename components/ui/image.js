'use client'

import * as React from 'react'
import { FiImage } from 'react-icons/fi'

export function Image({ 
  src, 
  alt, 
  className, 
  width, 
  height, 
  priority = false,
  ...props 
}) {
  const [isLoaded, setIsLoaded] = React.useState(false)
  const [hasError, setHasError] = React.useState(false)

  return (
    <div className={`relative overflow-hidden ${className || ''}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${hasError ? 'hidden' : ''}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        loading={priority ? 'eager' : 'lazy'}
        {...props}
      />
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 animate-pulse bg-ink-100" />
      )}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-ink-50 text-xs font-medium text-ink-400">
          <FiImage className="h-5 w-5" aria-hidden />
          Image not available
        </div>
      )}
    </div>
  )
}

export function ProjectImage({ src, alt, className, ...props }) {
  return (
    <div className="flex h-[140px] items-center justify-center overflow-hidden border-b border-ink-200 bg-ink-50">
      <Image 
        src={src} 
        alt={alt} 
        className="h-full w-full"
        {...props}
      />
    </div>
  )
}

export function TutorialImage({ src, alt, className, ...props }) {
  return (
    <div className="mb-4 h-32 w-full overflow-hidden rounded-lg border border-ink-200 bg-ink-50">
      <Image 
        src={src} 
        alt={alt} 
        className="h-full w-full"
        {...props}
      />
    </div>
  )
}