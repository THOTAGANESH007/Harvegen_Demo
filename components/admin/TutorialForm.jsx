'use client'

import { useState, useEffect } from 'react'
import { FiSave, FiLoader, FiX, FiPlus, FiChevronUp, FiChevronDown, FiAlertCircle } from 'react-icons/fi'

export default function TutorialForm({ initial = {}, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    course: initial.course || '',
    description: initial.description || '',
    articles: initial.articles || [] // array of object IDs
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const [coursesList, setCoursesList] = useState([])
  const [allArticles, setAllArticles] = useState([])
  const [selectedArticleId, setSelectedArticleId] = useState('')

  useEffect(() => {
    // Fetch courses
    fetch('/api/courses')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data.length > 0) {
          setCoursesList(json.data)
          if (!form.course) setForm(f => ({ ...f, course: json.data[0].slug }))
        }
      })
      .catch(err => console.error('Failed to load courses', err))

    // Fetch all articles
    fetch('/api/articles?limit=1000') // fetch all to map
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setAllArticles(json.data.articles || [])
        }
      })
      .catch(err => console.error('Failed to load articles', err))
  }, [])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleAddArticle = () => {
    if (!selectedArticleId) return
    // Prevent duplicates
    if (!form.articles.some(id => id === selectedArticleId || (id._id && id._id === selectedArticleId))) {
      // Find full article to store (in case it was populated initially)
      const articleToAdd = allArticles.find(a => a._id === selectedArticleId) || selectedArticleId
      set('articles', [...form.articles, articleToAdd])
    }
    setSelectedArticleId('')
  }

  const handleRemoveArticle = (index) => {
    set('articles', form.articles.filter((_, i) => i !== index))
  }

  const moveArticle = (index, direction) => {
    const newArticles = [...form.articles]
    const swapIndex = index + direction
    if (swapIndex < 0 || swapIndex >= newArticles.length) return
    const temp = newArticles[index]
    newArticles[index] = newArticles[swapIndex]
    newArticles[swapIndex] = temp
    set('articles', newArticles)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    // Map articles back to just their IDs for the API request
    const payload = {
      ...form,
      articles: form.articles.map(a => a._id || a)
    }

    try {
      // For updates, use slug-based endpoint; for new, POST to base endpoint
      const id = initial.slug || initial._id
      const url = isNew ? endpoint : `${endpoint}/${id}`
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(payload)
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error || 'Failed to save tutorial module')
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const input = "w-full bg-white border border-ink-300 rounded-lg px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-ink-400"
  
  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in relative">
      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200">
          <FiAlertCircle className="h-4 w-4 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Basic Info */}
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Module Title *</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} required className={input} placeholder="e.g. Getting Started with C" />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Parent Course *</label>
          <select value={form.course} onChange={e => set('course', e.target.value)} className={input}>
            {coursesList.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Description</label>
          <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} className={input} placeholder="Brief description of this module..." />
        </div>
      </div>

      {/* Map Articles */}
      <div className="rounded-xl border border-ink-200 bg-ink-50/60 p-5">
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-800">Map Articles to this Module</h3>
        
        {/* Add Article Control */}
        <div className="flex gap-2 mb-6">
          <select 
            value={selectedArticleId} 
            onChange={(e) => setSelectedArticleId(e.target.value)} 
            className={input}
          >
            <option value="">-- Select an Article to Add --</option>
            {allArticles.map(a => (
              <option key={a._id} value={a._id}>{a.title}</option>
            ))}
          </select>
          <button 
            type="button" 
            onClick={handleAddArticle}
            disabled={!selectedArticleId}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-50"
          >
            <FiPlus /> Add
          </button>
        </div>

        {/* List of mapped articles */}
        {form.articles.length === 0 ? (
          <div className="rounded-lg border border-dashed border-ink-300 py-8 text-center text-sm text-ink-500">
            No articles mapped yet. Add some articles to build this tutorial module.
          </div>
        ) : (
          <div className="space-y-2">
            {form.articles.map((article, index) => {
              // Handle populated article vs just ID
              const articleObj = typeof article === 'string' ? allArticles.find(a => a._id === article) : article;
              const title = articleObj ? articleObj.title : 'Loading...';
              
              return (
                <div key={index} className="flex items-center gap-3 rounded-lg border border-ink-200 bg-white p-2.5 transition-colors hover:border-ink-300">
                  <div className="flex flex-col items-center gap-0.5 px-1 text-ink-500">
                    <button type="button" onClick={() => moveArticle(index, -1)} disabled={index === 0} className="rounded p-0.5 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" aria-label="Move up"><FiChevronUp className="h-3.5 w-3.5" /></button>
                    <button type="button" onClick={() => moveArticle(index, 1)} disabled={index === form.articles.length - 1} className="rounded p-0.5 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" aria-label="Move down"><FiChevronDown className="h-3.5 w-3.5" /></button>
                  </div>
                  <span className="text-ink-500 font-mono text-xs w-6">{index + 1}.</span>
                  <span className="flex-1 text-sm text-ink-800 font-medium">{title}</span>
                  <button type="button" onClick={() => handleRemoveArticle(index)} className="rounded-md p-2 text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600">
                    <FiX />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions */}
      <div className="sticky bottom-0 -mx-6 -mb-6 mt-8 flex gap-3 border-t border-ink-200 bg-white/90 p-4 backdrop-blur">
        <button type="button" onClick={onCancel} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiSave className="w-4 h-4" />}
          {isNew ? 'Create Module' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
