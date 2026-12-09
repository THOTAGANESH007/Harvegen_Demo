'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiHome, FiBookOpen, FiLayers, FiCpu, FiUser } from 'react-icons/fi'

const navItems = [
  { name: 'Home', path: '/', icon: FiHome },
  { name: 'Learn', path: '/tutorials', icon: FiBookOpen },
  { name: 'Projects', path: '/projects', icon: FiLayers },
  { name: 'Simulator', path: '/simulator', icon: FiCpu },
  { name: 'Profile', path: '/profile', icon: FiUser },
]

function BottomNav() {
  const [isVisible, setIsVisible] = useState(true)
  const lastY = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setIsVisible(!(y > lastY.current && y > 120))
      lastY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (pathname?.startsWith('/admin')) return null

  return (
    <nav
      id="bottom-nav"
      aria-label="Mobile"
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-ink-200 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl transition-transform duration-300 md:hidden ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid h-16 grid-cols-5">
        {navItems.map((item) => {
          const active = item.path === '/' ? pathname === '/' : pathname?.startsWith(item.path)
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              href={item.path}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active ? 'text-ink-900' : 'text-ink-400 hover:text-ink-700'
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? 'text-primary-600' : ''}`} />
              {item.name}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
