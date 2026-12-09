'use client'

import { useUser } from '@/context/UserContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import AdminSidebar from '@/components/admin/AdminSidebar'

export default function AdminLayout({ children }) {
  const { user, isLoggedIn, hydrated } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (hydrated) {
      if (!isLoggedIn) {
        router.replace('/')
      }
    }
  }, [hydrated, isLoggedIn, user, router])

  if (!hydrated || !isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-ink-300 border-t-primary-500" />
          <p className="text-sm text-ink-500">Verifying access…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex overflow-hidden bg-white pt-16 text-ink-900" style={{ height: '100vh' }}>
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto bg-ink-50/60">
        <div className="mx-auto max-w-7xl px-6 py-8 pb-32 lg:px-10">{children}</div>
      </main>
    </div>
  )
}
