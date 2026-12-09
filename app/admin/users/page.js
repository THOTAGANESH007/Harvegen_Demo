'use client'

import { useState } from 'react'
import AdminTable from '@/components/admin/AdminTable'
import { FiSave, FiLoader, FiShield, FiUser } from 'react-icons/fi'

// Custom UserForm component since it only edits roles
function UserRoleForm({ initial, endpoint, headers, onSuccess, onCancel }) {
  const [role, setRole] = useState(initial?.role || 'user')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${endpoint}/${initial._id}`, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error || 'Failed to update user role')
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200">{error}</div>}

      <div className="mb-4">
        <p className="text-ink-500 text-sm mb-1">User:</p>
        <p className="text-ink-900 font-semibold">{initial.name} ({initial.email})</p>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Role</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole('user')}
            className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors ${
              role === 'user' ? 'border-primary-500 bg-primary-50 text-ink-900 ring-1 ring-primary-300' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900'
            }`}
          >
            <FiUser className="h-5 w-5" />
            <span className="text-sm font-medium">Standard User</span>
          </button>
          
          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors ${
              role === 'admin' ? 'border-primary-500 bg-primary-50 text-ink-900 ring-1 ring-primary-300' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900'
            }`}
          >
            <FiShield className="h-5 w-5" />
            <span className="text-sm font-medium">Administrator</span>
          </button>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-ink-200">
        <button type="button" onClick={onCancel} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiSave className="w-4 h-4" />}
          Update Role
        </button>
      </div>
    </form>
  )
}

const columns = [
  { key: 'name', label: 'Name', render: (v, row) => <div className="flex flex-col"><span className="font-medium text-ink-900">{v}</span><span className="text-xs text-ink-500">{row.email}</span></div> },
  { key: 'role', label: 'Role', render: v => (
    <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
      v === 'admin' ? 'bg-violet-50 text-violet-700 ring-violet-200' : 'bg-ink-100 text-ink-500 ring-ink-200'
    }`}>
      {v === 'admin' ? 'Admin' : 'User'}
    </span>
  )},
  { key: 'college', label: 'College', render: v => <span className="text-ink-500 text-sm truncate max-w-[150px]">{v || '—'}</span> },
  { key: 'branch', label: 'Branch', render: v => <span className="text-ink-500 text-sm truncate max-w-[150px]">{v || '—'}</span> },
  { key: 'createdAt', label: 'Registered', render: v => <span className="text-ink-500 text-sm">{new Date(v).toLocaleDateString()}</span> },
]

export default function AdminUsersPage() {
  return (
    <AdminTable
      title="User Management"
      endpoint="/api/users"
      columns={columns}
      idField="_id"
      rowIdentifier={(r) => r.name}
      renderForm={(props) => <UserRoleForm {...props} />}
    />
  )
}
