'use client'

import { useEffect } from 'react'

/**
 * The whole site (public pages and the admin panel) uses the light theme.
 * Make sure no stale `dark` class is left on <html> from an earlier session.
 */
export default function ThemeController() {
  useEffect(() => {
    document.documentElement.classList.remove('dark')
  }, [])

  return null
}
