'use client'

import { useState } from 'react'
import { useUser } from '@/context/UserContext'
import CloudinaryUploader from './CloudinaryUploader'
import { FiLoader, FiAlertCircle } from 'react-icons/fi'

const DIFFICULTIES = ['beginner', 'intermediate', 'advanced']

export default function ProjectForm({ initial = {}, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    description: initial.description || '',
    fullContent: initial.fullContent || '',
    difficulty: initial.difficulty || 'beginner',
    mcu: initial.mcu || '',
    imageURL: initial.imageURL || '',
    gitHubLink: initial.gitHubLink || '',
    tags: (initial.tags || []).join(', '),
    featured: initial.featured || false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      }
      const id = initial.slug || initial._id
      const res = await fetch(isNew ? endpoint : `${endpoint}/${id}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error || JSON.stringify(json.details))
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required
          className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Short Description *</label>
        <textarea value={form.description} onChange={e => set('description', e.target.value)} required rows={2}
          className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Full Content (Markdown)</label>
        <textarea value={form.fullContent} onChange={e => set('fullContent', e.target.value)} rows={8}
          placeholder="# Project Overview&#10;&#10;Write full Markdown content here..."
          className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm font-mono focus:outline-none focus:border-primary-500 transition-colors resize-y focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Difficulty *</label>
          <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400">
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d[0].toUpperCase() + d.slice(1)}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">MCU</label>
          <input value={form.mcu} onChange={e => set('mcu', e.target.value)} placeholder="e.g. STM32F407"
            className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Tags (comma-separated)</label>
        <input value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="iot, stm32, beginner"
          className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">GitHub Link</label>
        <input value={form.gitHubLink} onChange={e => set('gitHubLink', e.target.value)} type="url" placeholder="https://github.com/..."
          className="w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400" />
      </div>

      <CloudinaryUploader
        label="Project Image"
        folder="harvegen/projects"
        current={form.imageURL}
        onUpload={url => set('imageURL', url)}
      />

      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)}
          className="w-4 h-4 rounded border-ink-300 accent-primary-600" />
        <span className="text-sm text-ink-700">Mark as Featured</span>
      </label>

      {error && <p className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200"><FiAlertCircle className="h-4 w-4 shrink-0" />{error}</p>}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading && <FiLoader className="w-4 h-4 animate-spin" />}
          {isNew ? 'Create Project' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
