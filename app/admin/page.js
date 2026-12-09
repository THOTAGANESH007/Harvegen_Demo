'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FiLayers, FiBookOpen, FiPackage, FiMail, FiArrowUpRight, FiZap, FiPlus, FiCheckCircle } from 'react-icons/fi'

const CARDS = [
  { label: 'Projects', endpoint: '/api/projects', icon: FiLayers, href: '/admin/projects' },
  { label: 'Tutorials', endpoint: '/api/tutorials', icon: FiBookOpen, href: '/admin/tutorials' },
  { label: 'Resources', endpoint: '/api/resources', icon: FiPackage, href: '/admin/resources' },
  { label: 'Leads', endpoint: '/api/contact', icon: FiMail, href: '/admin/leads' },
]

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const results = await Promise.allSettled(
        CARDS.map(c => fetch(`${c.endpoint}?limit=1`).then(r => r.json()))
      )
      const s = {}
      CARDS.forEach((c, i) => {
        const r = results[i]
        if (r.status === 'fulfilled' && r.value.success) {
          const d = r.value.data
          s[c.label] = d.total ?? (Array.isArray(d) ? d.length : '—')
        } else {
          s[c.label] = '—'
        }
      })
      setStats(s)
      setLoading(false)
    }
    fetchStats()
  }, [])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-1 border-b border-ink-200 pb-6">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500">Overview</p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Dashboard</h1>
        <p className="text-sm text-ink-500">Welcome to the Harvegen Admin CMS. Manage all platform content from here.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CARDS.map(({ label, icon: Icon, href }) => (
          <Link key={label} href={href}
            className="group rounded-xl border border-ink-200 bg-white p-5 transition-colors hover:border-ink-300 hover:bg-ink-50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-ink-500">{label}</span>
              <Icon className="h-4 w-4 text-ink-500 transition-colors group-hover:text-ink-700" />
            </div>
            <div className="mt-3 font-mono text-3xl font-semibold tabular-nums tracking-tight text-ink-900">
              {loading ? <span className="inline-block h-8 w-14 animate-pulse rounded-md bg-ink-100 align-middle" /> : stats[label] ?? 0}
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-ink-500 transition-colors group-hover:text-primary-600">
              Manage <FiArrowUpRight className="h-3 w-3" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-ink-200 bg-white">
        <div className="flex items-center gap-2 border-b border-ink-200 px-5 py-4">
          <FiZap className="h-4 w-4 text-primary-600" />
          <h2 className="text-sm font-semibold text-ink-900">Quick actions</h2>
        </div>
        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Add Project', href: '/admin/projects', desc: 'Create a new embedded project' },
            { label: 'Add Tutorial', href: '/admin/tutorials', desc: 'Write a new tutorial article' },
            { label: 'Add Resource', href: '/admin/resources', desc: 'Upload a datasheet or tool' },
            { label: 'View Leads', href: '/admin/leads', desc: 'Check contact form submissions' },
          ].map(a => (
            <Link key={a.label} href={a.href}
              className="group flex items-start gap-3 rounded-lg border border-ink-200 bg-ink-50/60 p-4 transition-colors hover:border-ink-300 hover:bg-ink-50">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink-300 bg-white text-ink-500 transition-colors group-hover:text-ink-900">
                <FiPlus className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-ink-900">{a.label}</span>
                <span className="block text-xs text-ink-500">{a.desc}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="flex gap-3 rounded-xl border border-ink-200 bg-white p-5">
        <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        <div>
          <h3 className="text-sm font-semibold text-ink-900">CMS active</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-500">
            All content is now database-driven. Changes made here are immediately reflected on the live site.
            The API is protected with RBAC — only admin users can write or delete data.
          </p>
        </div>
      </div>
    </div>
  )
}
