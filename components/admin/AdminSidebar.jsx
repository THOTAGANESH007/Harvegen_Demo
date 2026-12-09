'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@/context/UserContext'
import { LogoMark } from '@/components/Logo'
import {
  FiHome, FiLayers, FiBookOpen, FiPackage, FiImage,
  FiLogOut, FiBarChart2, FiUsers, FiFileText, FiGrid, FiInbox
} from 'react-icons/fi'

const navSections = [
  {
    label: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: FiBarChart2 },
    ],
  },
  {
    label: 'Content',
    items: [
      { href: '/admin/projects', label: 'Projects', icon: FiLayers },
      { href: '/admin/courses', label: 'Courses', icon: FiBookOpen },
      { href: '/admin/tutorials', label: 'Tutorials (Modules)', icon: FiGrid },
      { href: '/admin/articles', label: 'Articles', icon: FiFileText },
      { href: '/admin/resources', label: 'Resources', icon: FiPackage },
      { href: '/admin/hero-slider', label: 'Hero Slider', icon: FiImage },
    ],
  },
  {
    label: 'People',
    items: [
      { href: '/admin/users', label: 'Users', icon: FiUsers },
      { href: '/admin/leads', label: 'Leads / CRM', icon: FiInbox },
    ],
  },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const { user, logout } = useUser()

  return (
    <aside className="sticky top-0 flex h-full w-64 shrink-0 flex-col overflow-y-auto border-r border-ink-200 bg-white">
      {/* Brand */}
      <div className="flex items-center gap-2.5 border-b border-ink-200 px-5 py-4">
        <LogoMark className="h-7 w-7" />
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight text-ink-900">Harvegen</div>
          <div className="text-[11px] font-medium text-ink-500">Admin CMS</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 px-3 py-5">
        {navSections.map(section => (
          <div key={section.label}>
            <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide text-ink-500">{section.label}</p>
            <div className="space-y-0.5">
              {section.items.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href))
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-ink-100 text-ink-900'
                        : 'text-ink-500 hover:bg-ink-50 hover:text-ink-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-primary-600' : ''}`} />
                    {label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User & Logout */}
      <div className="border-t border-ink-200 p-3">
        <div className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-300 bg-ink-100 text-xs font-semibold text-ink-900">
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-ink-900">{user?.name}</div>
            <div className="truncate text-xs text-ink-500">{user?.email}</div>
          </div>
        </div>
        <Link href="/" className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900">
          <FiHome className="h-4 w-4" />
          Back to site
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-sm text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <FiLogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
