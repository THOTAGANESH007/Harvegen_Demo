'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useUser } from '@/context/UserContext'
import TutorialForm from '@/components/admin/TutorialForm'
import { FiPlus, FiEdit2, FiTrash2, FiLoader, FiMenu, FiSave } from 'react-icons/fi'

export default function AdminTutorialsPage() {
  const { user, hydrated } = useUser()
  const [courses, setCourses] = useState([])
  const [activeCourse, setActiveCourse] = useState('')
  const [tutorials, setTutorials] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [orderChanged, setOrderChanged] = useState(false)

  const dragIdx = useRef(null)
  const dragOverIdx = useRef(null)

  const getHeaders = useCallback(() => ({
    'x-user-role': user?.role || '',
    'x-user-email': user?.email || '',
  }), [user])

  // Load courses
  useEffect(() => {
    fetch('/api/courses')
      .then(r => r.json())
      .then(json => {
        if (json.success && json.data.length > 0) {
          setCourses(json.data)
          setActiveCourse(json.data[0].slug)
        }
      })
      .catch(console.error)
  }, [])

  // Load tutorials for selected course
  const fetchTutorials = useCallback(async () => {
    if (!hydrated || !activeCourse) return
    setLoading(true)
    setOrderChanged(false)
    try {
      const res = await fetch(`/api/tutorials?course=${activeCourse}&limit=200`, { headers: getHeaders() })
      const json = await res.json()
      if (json.success) setTutorials(json.data.tutorials || [])
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }, [activeCourse, hydrated, getHeaders])

  useEffect(() => { fetchTutorials() }, [fetchTutorials])

  /* ── Drag-to-reorder ── */
  const onDragStart = (idx) => { dragIdx.current = idx }
  const onDragEnter = (idx) => { dragOverIdx.current = idx }
  const onDragEnd = () => {
    const from = dragIdx.current
    const to = dragOverIdx.current
    if (from === null || to === null || from === to) return
    const reordered = [...tutorials]
    const [moved] = reordered.splice(from, 1)
    reordered.splice(to, 0, moved)
    setTutorials(reordered)
    setOrderChanged(true)
    dragIdx.current = null
    dragOverIdx.current = null
  }

  /* ── Save order ── */
  const saveOrder = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/tutorials', {
        method: 'PATCH',
        headers: { ...getHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds: tutorials.map(t => t._id) }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setOrderChanged(false)
    } catch (e) { alert(e.message) }
    finally { setSaving(false) }
  }

  /* ── Delete ── */
  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleteLoading(true)
    try {
      const res = await fetch(`/api/tutorials/${deleteTarget.slug}`, {
        method: 'DELETE',
        headers: getHeaders(),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setDeleteTarget(null)
      fetchTutorials()
    } catch (e) { alert(e.message) }
    finally { setDeleteLoading(false) }
  }

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Tutorial Modules</h1>
          <p className="text-ink-500 text-sm mt-0.5">Drag rows to reorder modules within a course.</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {orderChanged && (
            <button
              onClick={saveOrder}
              disabled={saving}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40"
            >
              {saving ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiSave className="w-4 h-4" />}
              Save Order
            </button>
          )}
          <button
            onClick={() => setEditing('new')}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60"
          >
            <FiPlus className="w-4 h-4" /> Add Module
          </button>
        </div>
      </div>

      {error && <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200 mb-4">{error}</div>}

      {/* Course filter tabs */}
      {courses.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {courses.map(c => (
            <button
              key={c.slug}
              onClick={() => setActiveCourse(c.slug)}
              className={`h-8 rounded-lg border px-3 text-sm font-medium transition-colors ${
                activeCourse === c.slug
                  ? 'border-ink-300 bg-ink-100 text-ink-900'
                  : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {/* Module list */}
      <div className="bg-white border border-ink-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <FiLoader className="w-6 h-6 animate-spin text-ink-500" />
          </div>
        ) : tutorials.length === 0 ? (
          <p className="text-center text-ink-500 py-12 text-sm">No modules for this course yet.</p>
        ) : (
          <table className="w-full">
            <thead className="border-b border-ink-200">
              <tr>
                <th className="w-10 px-3 py-3" />
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">#</th>
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">Module Title</th>
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">Articles</th>
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">Slug</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-ink-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutorials.map((tut, idx) => (
                <tr
                  key={tut._id}
                  draggable
                  onDragStart={() => onDragStart(idx)}
                  onDragEnter={() => onDragEnter(idx)}
                  onDragEnd={onDragEnd}
                  onDragOver={e => e.preventDefault()}
                  className="border-b border-ink-200 last:border-0 hover:bg-ink-50 transition-colors cursor-grab active:cursor-grabbing group"
                >
                  <td className="px-3 py-3 text-ink-500 group-hover:text-ink-600">
                    <FiMenu className="w-4 h-4" />
                  </td>
                  <td className="px-4 py-3 text-ink-500 text-sm">{idx + 1}</td>
                  <td className="px-4 py-3 font-medium text-ink-900">{tut.title}</td>
                  <td className="px-4 py-3 text-ink-500 text-sm">{tut.articles?.length || 0} articles</td>
                  <td className="px-4 py-3 text-ink-500 font-mono text-xs">{tut.slug}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setEditing(tut)}
                        className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
                        title="Edit"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(tut)}
                        className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600"
                        title="Delete"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Edit / Add Modal */}
      {editing !== null && (
        <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-ink-200 rounded-xl p-6 w-full max-w-2xl shadow-card-hover my-8">
            <h2 className="mb-5 text-base font-semibold text-ink-900">
              {editing === 'new' ? 'Add Module' : `Edit: ${editing.title}`}
            </h2>
            <TutorialForm
              initial={editing === 'new' ? {} : editing}
              isNew={editing === 'new'}
              endpoint="/api/tutorials"
              headers={getHeaders()}
              onSuccess={() => { setEditing(null); fetchTutorials() }}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-ink-200 rounded-xl p-6 w-full max-w-sm shadow-card-hover">
            <h2 className="mb-2 text-base font-semibold text-ink-900">Delete Module?</h2>
            <p className="text-ink-500 text-sm mb-1">
              <span className="text-ink-900 font-semibold">{deleteTarget.title}</span>
            </p>
            <p className="text-ink-500 text-sm mb-6">Articles mapped to this module will not be deleted, but they will become unlinked.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteTarget(null)} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40">Cancel</button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
              >
                {deleteLoading ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiTrash2 className="w-4 h-4" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
