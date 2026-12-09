'use client'

import { useState } from 'react'
import AdminTable from '@/components/admin/AdminTable'
import CloudinaryUploader from '@/components/admin/CloudinaryUploader'
import { FiLoader } from 'react-icons/fi'

const columns = [
  { key: 'imageURL', label: '', render: v => v ? <img src={v} alt="" className="h-9 w-14 rounded-md border border-ink-200 object-cover" /> : <div className="h-9 w-14 rounded-md border border-ink-200 bg-ink-100" /> },
  { key: 'title', label: 'Title' },
  { key: 'subtitle', label: 'Subtitle', render: v => <span className="text-xs text-ink-500">{v}</span> },
  { key: 'orderIndex', label: 'Order', render: v => <span className="font-mono text-sm tabular-nums text-ink-700">#{v}</span> },
  { key: 'isActive', label: 'Active', render: v => <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset gap-1.5 ${v ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-ink-100 text-ink-500 ring-ink-200'}`}><span className={`h-1.5 w-1.5 rounded-full ${v ? 'bg-emerald-500' : 'bg-ink-400'}`} />{v ? 'Active' : 'Hidden'}</span> },
]

function SliderForm({ initial = {}, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    subtitle: initial.subtitle || '',
    description: initial.description || '',
    ctaText: initial.ctaText || 'Explore',
    ctaLink: initial.ctaLink || '/projects',
    imageURL: initial.imageURL || '',
    orderIndex: initial.orderIndex ?? 0,
    isActive: initial.isActive ?? true,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const id = initial._id
      const res = await fetch(isNew ? endpoint : `${endpoint}/${id}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      onSuccess()
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Subtitle</label>
        <input value={form.subtitle} onChange={e => set('subtitle', e.target.value)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Description</label>
        <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 resize-none focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="mb-1.5 block text-xs font-medium text-ink-700">CTA Text</label>
          <input value={form.ctaText} onChange={e => set('ctaText', e.target.value)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
        <div><label className="mb-1.5 block text-xs font-medium text-ink-700">CTA Link</label>
          <input value={form.ctaLink} onChange={e => set('ctaLink', e.target.value)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="mb-1.5 block text-xs font-medium text-ink-700">Order Index</label>
          <input type="number" value={form.orderIndex} onChange={e => set('orderIndex', parseInt(e.target.value) || 0)} className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" /></div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={e => set('isActive', e.target.checked)} className="w-4 h-4 accent-primary-600" />
            <span className="text-sm text-ink-700">Active (visible on site)</span>
          </label>
        </div>
      </div>
      <CloudinaryUploader label="Slide Image *" folder="harvegen/slides" current={form.imageURL} onUpload={url => set('imageURL', url)} />
      {error && <p className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200">{error}</p>}
      <div className="flex gap-3">
        <button type="button" onClick={onCancel} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">Cancel</button>
        <button type="submit" disabled={loading} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading && <FiLoader className="w-4 h-4 animate-spin" />} {isNew ? 'Create Slide' : 'Save'}
        </button>
      </div>
    </form>
  )
}

export default function AdminHeroSliderPage() {
  return (
    <AdminTable title="Hero Slides" endpoint="/api/hero-slider" columns={columns}
      idField="_id" rowIdentifier={r => r.title}
      renderForm={props => <SliderForm {...props} />}
    />
  )
}
