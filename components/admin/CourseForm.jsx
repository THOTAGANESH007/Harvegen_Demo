'use client'

import { useState } from 'react'
import { FiSave, FiLoader, FiAlertCircle } from 'react-icons/fi'

export default function CourseForm({ initial, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [name, setName] = useState(initial?.name || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return setError('Course name is required')
    setLoading(true)
    setError(null)
    try {
      const url = isNew ? endpoint : `${endpoint}/${initial._id}`
      const method = isNew ? 'POST' : 'PUT'
      const res = await fetch(url, {
        method,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error || 'Failed to save course')
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200"><FiAlertCircle className="h-4 w-4 shrink-0" />{error}</div>}

      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Course Name *</label>
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Embedded C"
          className="w-full bg-white border border-ink-300 rounded-lg px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
        />
        <p className="text-xs text-ink-500 mt-1">Slug is auto-generated from the name.</p>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-ink-200">
        <button type="button" onClick={onCancel} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiSave className="w-4 h-4" />}
          {isNew ? 'Create Course' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
