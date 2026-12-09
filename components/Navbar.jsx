'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FiSearch, FiLogOut, FiShield, FiUser, FiMenu, FiX, FiCpu, FiChevronDown } from 'react-icons/fi'
import { useUser } from '../context/UserContext'
import LoginModal from './LoginModal'
import Logo from './Logo'
import { Alert, AlertTitle, AlertDescription } from './ui/alert'
import { Button } from './ui/button'

const navLinks = [
  { name: 'Tutorials', path: '/tutorials' },
  { name: 'Projects', path: '/projects' },
  { name: 'Articles', path: '/articles' },
  { name: 'MCUs', path: '/microcontrollers' },
  { name: 'Resources', path: '/resources' },
  { name: 'About', path: '/about' },
]

const isActivePath = (pathname, path) => (path === '/' ? pathname === '/' : pathname?.startsWith(path))

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-ink-200 bg-white p-0.5 pr-2 shadow-xs transition-colors hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:hover:bg-ink-800"
      >
        <img
          src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.name || 'U')}`}
          alt=""
          className="h-7 w-7 rounded-full bg-ink-100 object-cover"
        />
        <FiChevronDown className={`h-3.5 w-3.5 text-ink-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 origin-top-right animate-fade-in overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover dark:border-ink-700 dark:bg-ink-900"
        >
          <div className="border-b border-ink-100 px-4 py-3 dark:border-ink-800">
            <p className="truncate text-sm font-semibold text-ink-900 dark:text-white">{user?.name || 'User'}</p>
            <p className="truncate text-xs text-ink-500">{user?.email}</p>
          </div>
          <div className="p-1.5">
            <MenuLink href="/profile" icon={FiUser} onClick={() => setOpen(false)}>
              Your profile
            </MenuLink>
            {user?.role === 'admin' && (
              <MenuLink href="/admin" icon={FiShield} onClick={() => setOpen(false)}>
                Admin dashboard
              </MenuLink>
            )}
            <MenuLink href="/simulator" icon={FiCpu} onClick={() => setOpen(false)}>
              STM32 simulator
            </MenuLink>
          </div>
          <div className="border-t border-ink-100 p-1.5 dark:border-ink-800">
            <button
              role="menuitem"
              onClick={() => {
                setOpen(false)
                onLogout()
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800"
            >
              <FiLogOut className="h-4 w-4 text-ink-400" /> Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function MenuLink({ href, icon: Icon, children, onClick }) {
  return (
    <Link
      role="menuitem"
      href={href}
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800"
    >
      <Icon className="h-4 w-4 text-ink-400" /> {children}
    </Link>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [alert, setAlert] = useState(null)
  const searchRef = useRef(null)
  const pathname = usePathname()
  const router = useRouter()
  const { user, login, logout, isLoggedIn } = useUser()
  const isAdmin = pathname?.startsWith('/admin')

  const handleLogin = (userData) => {
    login(userData)
    setAlert({ type: 'success', title: 'Welcome back', message: `Signed in as ${userData.name || userData.email}.` })
    setTimeout(() => setAlert(null), 3000)
    if (userData.role === 'admin') router.push('/admin')
  }

  const handleLogout = async () => {
    await logout()
    setAlert({ type: 'info', title: 'Signed out', message: 'You have been signed out.' })
    setTimeout(() => setAlert(null), 3000)
    router.push('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/tutorials?search=${encodeURIComponent(searchQuery.trim())}`)
      setMobileOpen(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ⌘K / Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
          isAdmin
            ? 'border-ink-200 bg-white'
            : scrolled || mobileOpen
            ? 'border-ink-200/80 bg-white/85 shadow-xs backdrop-blur-xl dark:border-ink-800 dark:bg-ink-950/85'
            : 'border-transparent bg-white/0 dark:bg-ink-950/60'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8" aria-label="Main">
          <Logo className="shrink-0 dark:[&_span]:text-white" />

          <div className="hidden flex-1 items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.path)
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'text-ink-900 dark:text-white'
                      : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <form onSubmit={handleSearch} className="relative hidden xl:block" role="search">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" />
              <input
                ref={searchRef}
                type="search"
                placeholder="Search tutorials…"
                aria-label="Search tutorials"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-56 rounded-lg border border-ink-200 bg-ink-50/80 pl-8 pr-12 text-sm text-ink-900 placeholder:text-ink-400 transition focus:w-64 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/10 dark:border-ink-700 dark:bg-ink-900 dark:text-white"
              />
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-ink-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-400 dark:border-ink-700 dark:bg-ink-800">
                ⌘K
              </kbd>
            </form>

            <Button href="/simulator" variant="dark" size="sm" className="hidden sm:inline-flex" icon={<FiCpu className="h-3.5 w-3.5" />}>
              Simulator
            </Button>

            {isLoggedIn && user ? (
              <UserMenu user={user} onLogout={handleLogout} />
            ) : (
              <Button variant="secondary" size="sm" onClick={() => setShowLoginModal(true)} suppressHydrationWarning>
                Sign in
              </Button>
            )}

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="-mr-1 inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-100 lg:hidden dark:text-ink-300 dark:hover:bg-ink-800"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        <div
          className={`overflow-hidden border-t border-ink-100 bg-white transition-[max-height,opacity] duration-300 lg:hidden dark:border-ink-800 dark:bg-ink-950 ${
            mobileOpen ? 'max-h-[560px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <div className="space-y-4 px-4 py-4 sm:px-6">
            <form onSubmit={handleSearch} className="relative" role="search">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                placeholder="Search tutorials…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-9"
              />
            </form>
            <div className="grid gap-1">
              {[{ name: 'Home', path: '/' }, ...navLinks].map((link) => {
                const active = isActivePath(pathname, link.path)
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      active ? 'bg-ink-100 text-ink-900' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </div>
            <Button href="/simulator" variant="dark" className="w-full" icon={<FiCpu className="h-4 w-4" />}>
              Open STM32 simulator
            </Button>
          </div>
        </div>
      </header>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={handleLogin} />

      {alert && (
        <div className="fixed left-1/2 top-20 z-[60] w-full max-w-sm -translate-x-1/2 animate-slide-up px-4">
          <Alert variant={alert.type} className="shadow-card-hover">
            <AlertTitle>{alert.title}</AlertTitle>
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        </div>
      )}
    </>
  )
}

export default Navbar
