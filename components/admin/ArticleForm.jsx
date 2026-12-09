'use client'

import { useState } from 'react'
import { FiLoader, FiPlus, FiTrash2, FiCode, FiChevronUp, FiChevronDown, FiCheckSquare, FiTag, FiFileText, FiFlag, FiTarget, FiLink, FiAlertCircle } from 'react-icons/fi'
import Editor from '@monaco-editor/react'

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

// ─── Reusable string list builder ─────────────────────────────────────────────
function StringListBuilder({ label, items, onAdd, onRemove, onChange, placeholder, helpText }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-ink-200 pb-2">
        <div>
          <h3 className="text-sm font-semibold text-ink-900">{label}</h3>
          {helpText && <p className="text-xs text-ink-500 mt-0.5">{helpText}</p>}
        </div>
        <button type="button" onClick={onAdd}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-ink-300 bg-white px-2.5 text-xs font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          <FiPlus className="w-3 h-3" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <input
              value={item}
              onChange={e => onChange(idx, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
            />
            <button type="button" onClick={() => onRemove(idx)} disabled={items.length === 1}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-30">
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ArticleForm({ initial = {}, isNew, endpoint, headers, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    description: initial.description || '',
    time: initial.time || '',
    difficulty: initial.difficulty || 'Beginner',
    featured: initial.featured || false,
    // Structured fields
    whatYoullLearn: initial.whatYoullLearn?.length > 0 ? initial.whatYoullLearn : [''],
    topicsCovered: initial.topicsCovered?.length > 0 ? initial.topicsCovered : [''],
    sections: initial.sections?.length > 0 ? initial.sections : [{ heading: '', description: '' }],
    practiceExercises: initial.practiceExercises?.length > 0 ? initial.practiceExercises : [''],
    prerequisites: initial.prerequisites?.length > 0 ? initial.prerequisites : [''],
    additionalResources: initial.additionalResources?.length > 0
      ? initial.additionalResources
      : [{ label: '', url: '' }],
    codeSections: initial.codeSections || [],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  // ─── Topics (legacy) ─────────────────────────────────────────────────────────────────────────
  const updateTopic = (i, v) => { const a = [...form.topics]; a[i] = v; set('topics', a) }
  const addTopic = () => set('topics', [...form.topics, ''])
  const removeTopic = (i) => { if (form.topics.length === 1) return; set('topics', form.topics.filter((_, x) => x !== i)) }

  // ─── What You'll Learn ─────────────────────────────────────────────────────────────
  const updateLearnItem = (i, v) => { const a = [...form.whatYoullLearn]; a[i] = v; set('whatYoullLearn', a) }
  const addLearnItem = () => set('whatYoullLearn', [...form.whatYoullLearn, ''])
  const removeLearnItem = (i) => { if (form.whatYoullLearn.length === 1) return; set('whatYoullLearn', form.whatYoullLearn.filter((_, x) => x !== i)) }

  // ─── Topics Covered ──────────────────────────────────────────────────────────────
  const updateCoveredTopic = (i, v) => { const a = [...form.topicsCovered]; a[i] = v; set('topicsCovered', a) }
  const addCoveredTopic = () => set('topicsCovered', [...form.topicsCovered, ''])
  const removeCoveredTopic = (i) => { if (form.topicsCovered.length === 1) return; set('topicsCovered', form.topicsCovered.filter((_, x) => x !== i)) }

  // ─── Sections ─────────────────────────────────────────────────────────────
  const addSection = () => set('sections', [...form.sections, { heading: '', description: '' }])
  const removeSection = (i) => { if (form.sections.length === 1) return; set('sections', form.sections.filter((_, x) => x !== i)) }
  const updateSection = (i, field, val) => {
    const a = [...form.sections]; a[i] = { ...a[i], [field]: val }; set('sections', a)
  }
  const moveSection = (i, dir) => {
    const a = [...form.sections]
    const swap = i + dir
    if (swap < 0 || swap >= a.length) return
    ;[a[i], a[swap]] = [a[swap], a[i]]
    set('sections', a)
  }

  // ─── Practice Exercises ───────────────────────────────────────────────────
  const updateExercise = (i, v) => { const a = [...form.practiceExercises]; a[i] = v; set('practiceExercises', a) }
  const addExercise = () => set('practiceExercises', [...form.practiceExercises, ''])
  const removeExercise = (i) => { if (form.practiceExercises.length === 1) return; set('practiceExercises', form.practiceExercises.filter((_, x) => x !== i)) }

  // ─── Prerequisites ────────────────────────────────────────────────────────
  const updatePrereq = (i, v) => { const a = [...form.prerequisites]; a[i] = v; set('prerequisites', a) }
  const addPrereq = () => set('prerequisites', [...form.prerequisites, ''])
  const removePrereq = (i) => { if (form.prerequisites.length === 1) return; set('prerequisites', form.prerequisites.filter((_, x) => x !== i)) }

  // ─── Additional Resources ─────────────────────────────────────────────────
  const updateResource = (i, field, val) => {
    const a = [...form.additionalResources]; a[i] = { ...a[i], [field]: val }; set('additionalResources', a)
  }
  const addResource = () => set('additionalResources', [...form.additionalResources, { label: '', url: '' }])
  const removeResource = (i) => { if (form.additionalResources.length === 1) return; set('additionalResources', form.additionalResources.filter((_, x) => x !== i)) }

  // ─── Code Sections ────────────────────────────────────────────────────────
  const addCodeSection = () => set('codeSections', [...form.codeSections, {
    title: 'New Example', language: 'c',
    initialCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello World!\\n");\n    return 0;\n}'
  }])
  const updateCodeSection = (i, field, val) => {
    const a = [...form.codeSections]; a[i] = { ...a[i], [field]: val }; set('codeSections', a)
  }
  const removeCodeSection = (i) => set('codeSections', form.codeSections.filter((_, x) => x !== i))

  // ─── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const cleanSections = form.sections.filter(s => s.heading.trim() && s.description.trim())
      if (cleanSections.length === 0) throw new Error('At least one content section is required.')

      const payload = {
        title: form.title,
        description: form.description,
        time: form.time,
        difficulty: form.difficulty,
        featured: form.featured,
        whatYoullLearn: form.whatYoullLearn.filter(t => t.trim()),
        topicsCovered: form.topicsCovered.filter(t => t.trim()),
        sections: cleanSections,
        practiceExercises: form.practiceExercises.filter(p => p.trim()),
        prerequisites: form.prerequisites.filter(p => p.trim()),
        additionalResources: form.additionalResources.filter(r => r.label.trim() || r.url.trim()),
        codeSections: form.codeSections,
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

  const input = "w-full px-3.5 py-2.5 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
  const section = "border-t border-ink-200 pt-6 space-y-4"
  const sectionTitle = "flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-800"

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* ── Meta ── */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Article Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required className={input} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Difficulty *</label>
          <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)} className={input}>
            {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-700">Duration *</label>
          <input value={form.time} onChange={e => set('time', e.target.value)} placeholder="e.g. 25 min" required className={input} />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-700">Article Description *</label>
        <textarea
          value={form.description}
          onChange={e => set('description', e.target.value)}
          required
          rows={3}
          placeholder="A concise description of what this article covers — shown below the title in the article banner."
          className={`${input} resize-none`}
        />
      </div>

      {/* ── What You'll Learn ── */}
      <div className={section}>
        <p className={sectionTitle}><FiCheckSquare className="h-3.5 w-3.5 text-emerald-700" /> What You&apos;ll Learn</p>
        <StringListBuilder
          label="Learning Outcomes"
          items={form.whatYoullLearn}
          onAdd={addLearnItem}
          onRemove={removeLearnItem}
          onChange={updateLearnItem}
          placeholder="e.g. Understand GPIO pin configuration"
          helpText="Each item appears as a checklist entry in the green 'What You'll Learn' card."
        />
      </div>

      {/* ── Topics Covered ── */}
      <div className={section}>
        <p className={sectionTitle}><FiTag className="h-3.5 w-3.5 text-violet-700" /> Topics Covered</p>
        <StringListBuilder
          label="Topics Covered"
          items={form.topicsCovered}
          onAdd={addCoveredTopic}
          onRemove={removeCoveredTopic}
          onChange={updateCoveredTopic}
          placeholder="e.g. GPIO, Interrupts, PWM, Timers"
          helpText="Displayed as pill chips in the 'Topics Covered' section."
        />
      </div>

      {/* ── Content Sections ── */}
      <div className={section}>
        <div className="flex items-center justify-between">
          <div>
            <p className={sectionTitle}><FiFileText className="h-3.5 w-3.5 text-primary-600" /> Content Sections</p>
            <p className="text-xs text-ink-500 mt-1">Each section renders as a card with an accent left border.</p>
          </div>
          <button type="button" onClick={addSection}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-ink-300 bg-white px-2.5 text-xs font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
            <FiPlus className="w-4 h-4" /> Add Section
          </button>
        </div>

        <div className="space-y-4">
          {form.sections.map((sec, idx) => (
            <div key={idx} className="relative space-y-3 rounded-lg border border-ink-200 border-l-2 border-l-primary-500 bg-ink-50/60 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wide text-ink-500">Section {idx + 1}</span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => moveSection(idx, -1)} disabled={idx === 0}
                    className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30">
                    <FiChevronUp className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => moveSection(idx, 1)} disabled={idx === form.sections.length - 1}
                    className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30">
                    <FiChevronDown className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => removeSection(idx)} disabled={form.sections.length === 1}
                    className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-30">
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <input
                value={sec.heading}
                onChange={e => updateSection(idx, 'heading', e.target.value)}
                placeholder="Section Heading (e.g. What is a GPIO Pin?)"
                className="w-full px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm font-semibold focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
              />
              <textarea
                value={sec.description}
                onChange={e => updateSection(idx, 'description', e.target.value)}
                placeholder="Explain the concept in clear, plain text..."
                rows={4}
                className="w-full px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-700 text-sm focus:outline-none focus:border-primary-500 transition-colors resize-y focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Prerequisites ── */}
      <div className={section}>
        <p className={sectionTitle}><FiFlag className="h-3.5 w-3.5 text-sky-700" /> Prerequisites</p>
        <StringListBuilder
          label="Prerequisites"
          items={form.prerequisites}
          onAdd={addPrereq}
          onRemove={removePrereq}
          onChange={updatePrereq}
          placeholder="e.g. Basic understanding of C syntax"
        />
      </div>

      {/* ── Practice Exercises ── */}
      <div className={section}>
        <p className={sectionTitle}><FiTarget className="h-3.5 w-3.5 text-amber-700" /> Practice Exercises</p>
        <StringListBuilder
          label="Practice Exercises"
          items={form.practiceExercises}
          onAdd={addExercise}
          onRemove={removeExercise}
          onChange={updateExercise}
          placeholder="e.g. Blink an LED on GPIO pin PA5"
        />
      </div>

      {/* ── Additional Resources ── */}
      <div className={section}>
        <div className="flex items-center justify-between border-b border-ink-200 pb-2">
          <div>
            <p className={sectionTitle}><FiLink className="h-3.5 w-3.5 text-violet-700" /> Additional Resources</p>
            <p className="text-xs text-ink-500 mt-0.5">Shown as clickable links in a resources card.</p>
          </div>
          <button type="button" onClick={addResource}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-ink-300 bg-white px-2.5 text-xs font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
            <FiPlus className="w-3 h-3" /> Add Resource
          </button>
        </div>
        <div className="space-y-2 mt-2">
          {form.additionalResources.map((res, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input
                value={res.label}
                onChange={e => updateResource(idx, 'label', e.target.value)}
                placeholder="Label (e.g. STM32 Reference Manual)"
                className="flex-1 px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
              />
              <input
                value={res.url}
                onChange={e => updateResource(idx, 'url', e.target.value)}
                placeholder="URL (https://...)"
                className="flex-1 px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 transition-colors focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
              />
              <button type="button" onClick={() => removeResource(idx)} disabled={form.additionalResources.length === 1}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-30">
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Code Snippets ── */}
      <div className={section}>
        <div className="flex items-center justify-between">
          <div>
            <p className={sectionTitle}><FiCode className="h-3.5 w-3.5 text-ink-700" /> Code Playgrounds</p>
            <p className="text-xs text-ink-500 mt-1">Appear in the &ldquo;Interactive Code Lab&rdquo; below the content.</p>
          </div>
          <button type="button" onClick={addCodeSection}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-ink-300 bg-white px-2.5 text-xs font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
            <FiPlus className="w-4 h-4" /> Add Snippet
          </button>
        </div>

        <div className="space-y-6">
          {form.codeSections.map((section, idx) => (
            <div key={idx} className="relative space-y-3 rounded-lg border border-ink-200 bg-ink-50/60 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wide text-ink-500">Snippet {idx + 1}</span>
                <button type="button" onClick={() => removeCodeSection(idx)}
                  className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                value={section.title}
                onChange={e => updateCodeSection(idx, 'title', e.target.value)}
                placeholder="e.g. Example 1: Blink LED"
                className="w-full px-3 py-2 bg-white border border-ink-300 rounded-lg text-ink-900 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 placeholder:text-ink-400"
              />
              <div className="h-[300px] border border-ink-200 rounded-lg overflow-hidden">
                <Editor
                  height="100%"
                  language={section.language}
                  theme="vs-dark"
                  value={section.initialCode}
                  onChange={val => updateCodeSection(idx, 'initialCode', val)}
                  options={{ minimap: { enabled: false }, fontSize: 14, padding: { top: 16 }, scrollBeyondLastLine: false }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Featured ── */}
      <div className="border-t border-ink-200 pt-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)}
            className="w-4 h-4 rounded border-ink-300 accent-primary-600" />
          <span className="text-sm text-ink-700">Mark as Featured</span>
        </label>
      </div>

      {error && (
        <p className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200"><FiAlertCircle className="h-4 w-4 shrink-0" />{error}</p>
      )}

      <div className="flex gap-3 pt-4">
        <button type="button" onClick={onCancel}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-ink-300 bg-white px-4 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60">
          {loading && <FiLoader className="w-4 h-4 animate-spin" />}
          {isNew ? 'Create Article' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
