'use client'

import { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'

function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 hidden h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-card-hover transition-all duration-200 hover:text-ink-900 md:flex ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <FiArrowUp className="h-4 w-4" />
    </button>
  )
}

export default BackToTop
