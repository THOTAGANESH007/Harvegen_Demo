'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@/context/UserContext'
import { FiMail, FiLoader, FiTrash2, FiDownload, FiRefreshCw, FiX } from 'react-icons/fi'

const STATUS_COLORS = {
  new: 'bg-primary-50 text-primary-700 ring-primary-200',
  read: 'bg-ink-100 text-ink-500 ring-ink-200',
  replied: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  archived: 'bg-amber-50 text-amber-700 ring-amber-200',
}

export default function AdminLeadsPage() {
  const { user } = useUser()
  const [leads, setLeads] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null) // lead detail modal
  const limit = 20

  const headers = { 'x-user-role': user?.role || '', 'x-user-email': user?.email || '' }

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page, limit })
      if (status) params.set('status', status)
      const res = await fetch(`/api/contact?${params}`, { headers })
      const json = await res.json()
      if (json.success) {
        setLeads(json.data.leads || [])
        setTotal(json.data.total || 0)
      }
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [page, status])

  useEffect(() => { fetchLeads() }, [fetchLeads])

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ status: newStatus }),
      })
      const json = await res.json()
      if (json.success) {
        setLeads(l => l.map(lead => lead._id === id ? { ...lead, status: newStatus } : lead))
        if (selected?._id === id) setSelected(s => ({ ...s, status: newStatus }))
      }
    } catch (err) { console.error(err) }
  }

  const deleteLead = async (id) => {
    if (!confirm('Delete this lead permanently?')) return
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE', headers })
      const json = await res.json()
      if (json.success) {
        setLeads(l => l.filter(lead => lead._id !== id))
        setTotal(t => t - 1)
        if (selected?._id === id) setSelected(null)
      }
    } catch (err) { console.error(err) }
  }

  const exportCSV = () => {
    const rows = [['Name', 'Email', 'Subject', 'Message', 'Status', 'Date']]
    leads.forEach(l => rows.push([l.name, l.email, l.subject || '', l.message, l.status, new Date(l.createdAt).toLocaleDateString()]))
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'leads.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Leads / CRM</h1>
          <p className="text-ink-500 text-sm mt-1">{total} contact form submissions</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchLeads} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40">
            <FiRefreshCw className="w-4 h-4" /> Refresh
          </button>
          <button onClick={exportCSV} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
            <FiDownload className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {[{ value: '', label: 'All' }, { value: 'new', label: 'New' }, { value: 'read', label: 'Read' }, { value: 'replied', label: 'Replied' }, { value: 'archived', label: 'Archived' }].map(s => (
          <button key={s.value} onClick={() => { setStatus(s.value); setPage(1) }}
            className={`h-8 rounded-lg border px-3 text-sm font-medium transition-colors ${status === s.value ? 'border-ink-300 bg-ink-100 text-ink-900' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900'}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-ink-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><FiLoader className="h-5 w-5 animate-spin text-ink-500" /></div>
        ) : leads.length === 0 ? (
          <div className="text-center py-20"><div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-ink-300 bg-white text-ink-500"><FiMail className="h-4 w-4" /></div><p className="text-sm font-medium text-ink-800">No leads found</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-ink-200">
                {['Name', 'Email', 'Subject', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-ink-500">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-ink-100">
                {leads.map(lead => (
                  <tr key={lead._id} className="hover:bg-ink-50 cursor-pointer transition-colors" onClick={() => setSelected(lead)}>
                    <td className="px-5 py-3.5 text-ink-900 font-medium">{lead.name}</td>
                    <td className="px-5 py-3.5 text-ink-500 font-mono text-xs">{lead.email}</td>
                    <td className="px-5 py-3.5 text-ink-500 max-w-[160px] truncate">{lead.subject || '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${STATUS_COLORS[lead.status]}`}>{lead.status}</span>
                    </td>
                    <td className="px-5 py-3.5 text-ink-500 text-xs">{new Date(lead.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        <select value={lead.status} onChange={e => updateStatus(lead._id, e.target.value)}
                          className="h-7 rounded-md border border-ink-300 bg-white px-2 text-xs text-ink-800 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                          {['new', 'read', 'replied', 'archived'].map(s => <option key={s}>{s}</option>)}
                        </select>
                        <button onClick={() => deleteLead(lead._id)} className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600">
                          <FiTrash2 className="w-3.5 h-3.5" />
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
          <p className="text-sm text-ink-500">Page <span className="font-mono text-ink-800">{page}</span> of <span className="font-mono text-ink-800">{totalPages}</span></p>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40">Previous</button>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40">Next</button>
          </div>
        </div>
      )}

      {/* Lead Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-ink-200 rounded-xl w-full max-w-lg shadow-card-hover">
            <div className="px-5 py-3.5 border-b border-ink-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink-900">Lead details</h2>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"><FiX className="h-4 w-4" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs font-medium uppercase tracking-wide text-ink-500 mb-1">Name</p><p className="text-ink-900 font-medium">{selected.name}</p></div>
                <div><p className="text-xs font-medium uppercase tracking-wide text-ink-500 mb-1">Email</p><p className="text-primary-600 font-mono text-sm">{selected.email}</p></div>
                <div><p className="text-xs font-medium uppercase tracking-wide text-ink-500 mb-1">Subject</p><p className="text-ink-700 text-sm">{selected.subject || '—'}</p></div>
                <div><p className="text-xs font-medium uppercase tracking-wide text-ink-500 mb-1">Date</p><p className="text-ink-700 text-sm">{new Date(selected.createdAt).toLocaleString()}</p></div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-500 mb-2">Message</p>
                <div className="whitespace-pre-wrap rounded-lg border border-ink-200 bg-white p-4 text-sm leading-relaxed text-ink-700">{selected.message}</div>
              </div>
              <div className="flex gap-3">
                {['new', 'read', 'replied', 'archived'].map(s => (
                  <button key={s} onClick={() => updateStatus(selected._id, s)}
                    className={`h-8 flex-1 rounded-md border text-xs font-medium transition-colors ${selected.status === s ? 'border-ink-300 bg-ink-100 text-ink-900' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900'}`}>
                    {s[0].toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
