'use client'

import { useState } from 'react'
import AdminTable from '@/components/admin/AdminTable'
import CloudinaryUploader from '@/components/admin/CloudinaryUploader'
import { FiLoader } from 'react-icons/fi'

const TYPE_COLORS = {
  'source-code': 'bg-primary-50 text-primary-700 ring-primary-200',
  'datasheet': 'bg-violet-50 text-violet-700 ring-violet-200',
  'tool': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'link': 'bg-amber-50 text-amber-700 ring-amber-200',
  'library': 'bg-pink-500/10 text-pink-400 ring-pink-500/20',
}

const columns = [
  { key: 'imageURL', label: '', render: v => v ? <img src={v} alt="" className="h-9 w-9 rounded-md border border-ink-200 object-cover" /> : <div className="h-9 w-9 rounded-md border border-ink-200 bg-ink-100" /> },
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Type', render: v => <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset font-mono ${TYPE_COLORS[v] || 'bg-ink-100 text-ink-500 ring-ink-200'}`}>{v}</span> },
  { key: 'metaData', label: 'Meta', render: v => <span className="text-xs text-ink-500 truncate">{v}</span> },
]

function ResourceForm({ initial = {}, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    name: initial.name || '',
    type: initial.type || 'source-code',
    metaData: initial.metaData || '',
    description: initial.description || '',
    link: initial.link || '',
    imageURL: initial.imageURL || '',
    tags: (initial.tags || []).join(', '),
    featured: initial.featured || false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) }
      const id = initial._id
      const res = await fetch(isNew ? endpoint : `${endpoint}/${id}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      onSuccess()
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Name *</label>
        <input value={form.name} onChange={e => set('name', e.target.value)} required className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Type *</label>
          <select value={form.type} onChange={e => set('type', e.target.value)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400">
            {['source-code', 'datasheet', 'tool', 'link', 'library'].map(t => <option key={t} value={t}>{t}</option>)}
          </select></div>
        <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Meta Data</label>
          <input value={form.metaData} onChange={e => set('metaData', e.target.value)} placeholder="PDF · 840 pages" className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      </div>
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Description</label>
        <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 resize-none focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Link / URL</label>
        <input value={form.link} onChange={e => set('link', e.target.value)} type="url" placeholder="https://..." className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Tags (comma-separated)</label>
        <input value={form.tags} onChange={e => set('tags', e.target.value)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <CloudinaryUploader label="Image" folder="harvegen/resources" current={form.imageURL} onUpload={url => set('imageURL', url)} />
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4 accent-primary-600" />
        <span className="text-sm text-ink-700">Featured</span>
      </label>
      {error && <p className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200">{error}</p>}
      <div className="flex gap-3">
        <button type="button" onClick={onCancel} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">Cancel</button>
        <button type="submit" disabled={loading} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading && <FiLoader className="w-4 h-4 animate-spin" />} {isNew ? 'Create' : 'Save'}
        </button>
      </div>
    </form>
  )
}

export default function AdminResourcesPage() {
  return (
    <AdminTable title="Resources" endpoint="/api/resources" columns={columns}
      idField="_id" rowIdentifier={r => r.name}
      filterOptions={[
        { value: 'source-code', label: 'Source Code' }, { value: 'datasheet', label: 'Datasheet' },
        { value: 'tool', label: 'Tool' }, { value: 'link', label: 'Link' }, { value: 'library', label: 'Library' },
      ]}
      queryKey="type"
      renderForm={props => <ResourceForm {...props} />}
    />
  )
}
