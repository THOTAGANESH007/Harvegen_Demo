'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@/context/UserContext'
import { FiSearch, FiFilter, FiPlus, FiEdit2, FiTrash2, FiLoader, FiAlertCircle, FiX, FiInbox, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

/**
 * Generic admin table with search, pagination, and CRUD actions.
 * Consumers pass: endpoint, columns, renderForm, filterOptions
 */
export default function AdminTable({
  title,
  endpoint,
  columns,
  renderForm,
  filterOptions = [],
  idField = '_id',
  rowIdentifier = (row) => row.title || row.name || row._id,
  queryKey = '',
}) {
  const { user, hydrated } = useUser()
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null) // null | 'new' | row object
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)
  const limit = 10

  // Build auth headers — always use current user values
  const getHeaders = () => ({
    'x-user-role': user?.role || '',
    'x-user-email': user?.email || '',
  })

  const fetchRows = useCallback(async () => {
    // Don't fetch until hydration is complete (user loaded from localStorage)
    if (!hydrated) return
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ page, limit })
      if (search) params.set('q', search)
      if (filter) params.set(queryKey || 'filter', filter)
      const res = await fetch(`${endpoint}?${params}`, { headers: getHeaders() })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      // Support both { data: [...] } and { data: { items: [...], total } }
      const data = json.data
      const list = Array.isArray(data) ? data : (data[Object.keys(data)[0]] || [])
      setRows(Array.isArray(list) ? list : [])
      setTotal(data.total || list.length)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, page, search, filter, queryKey, hydrated, user])

  useEffect(() => { fetchRows() }, [fetchRows])

  const handleDelete = async () => {
    if (!deleteTarget) return
    setActionLoading(true)
    try {
      const id = deleteTarget[idField] || deleteTarget._id
      const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE', headers: getHeaders() })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setDeleteTarget(null)
      fetchRows()
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const totalPages = Math.ceil(total / limit)

  const ctrlCls = 'h-9 rounded-lg border border-ink-300 bg-white text-sm text-ink-900 placeholder:text-ink-400 transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20'
  const ghostBtn = 'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-ink-300 bg-white px-3 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:pointer-events-none disabled:opacity-40'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">{title}</h1>
          <p className="mt-1 text-sm text-ink-500"><span className="font-mono tabular-nums text-ink-800">{total}</span> total entries</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing('new')}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700"
        >
          <FiPlus className="h-4 w-4" /> Add new
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            className={`${ctrlCls} w-full pl-9 pr-3`}
          />
        </div>
        {filterOptions.length > 0 && (
          <div className="relative">
            <FiFilter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
            <select
              value={filter}
              onChange={(e) => { setFilter(e.target.value); setPage(1) }}
              className={`${ctrlCls} pl-8 pr-8`}
            >
              <option value="">All</option>
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-ink-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <FiLoader className="h-5 w-5 animate-spin text-ink-500" />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center gap-2.5 py-20 text-red-700">
            <FiAlertCircle className="h-4 w-4" />
            <span className="text-sm">{error}</span>
          </div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-ink-300 bg-white text-ink-500">
              <FiInbox className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium text-ink-800">No entries found</p>
            <p className="mt-1 text-xs text-ink-500">Try a different search, or add a new entry.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-[1] bg-white">
                <tr className="border-b border-ink-200">
                  {columns.map((col) => (
                    <th key={col.key} className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-ink-500 ${col.className || ''}`}>
                      {col.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-ink-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {rows.map((row) => (
                  <tr key={row[idField]} className="transition-colors hover:bg-ink-50">
                    {columns.map((col) => (
                      <td key={col.key} className={`max-w-[220px] truncate px-4 py-3.5 text-ink-700 ${col.className || ''}`}>
                        {col.render ? col.render(row[col.key], row) : (row[col.key] || '—')}
                      </td>
                    ))}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setEditing(row)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
                          title="Edit"
                          aria-label="Edit"
                        >
                          <FiEdit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                          aria-label="Delete"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-500">
            Page <span className="font-mono text-ink-800">{page}</span> of <span className="font-mono text-ink-800">{totalPages}</span> · {total} total
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className={ghostBtn}
            >
              <FiChevronLeft className="h-4 w-4" /> Previous
            </button>
            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className={ghostBtn}
            >
              Next <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Editor Modal */}
      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-ink-200 bg-white shadow-card-hover">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-200 bg-white px-6 py-4">
              <h2 className="truncate text-base font-semibold text-ink-900">
                {editing === 'new' ? `New ${title.replace(/s$/, '')}` : `Edit ${rowIdentifier(editing)}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              {renderForm({
                initial: editing === 'new' ? {} : editing,
                isNew: editing === 'new',
                endpoint,
                headers: getHeaders(),
                onSuccess: () => { setEditing(null); fetchRows() },
                onCancel: () => setEditing(null),
              })}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-ink-200 bg-white p-6 shadow-card-hover">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 ring-1 ring-inset ring-red-200">
                <FiTrash2 className="h-4 w-4 text-red-700" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink-900">Delete entry?</h3>
                <p className="mt-1 text-sm text-ink-500">
                  &ldquo;<span className="text-ink-800">{rowIdentifier(deleteTarget)}</span>&rdquo; will be permanently deleted. This cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteTarget(null)} className={ghostBtn}>
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={actionLoading}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
              >
                {actionLoading && <FiLoader className="h-4 w-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
