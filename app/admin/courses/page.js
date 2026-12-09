'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useUser } from '@/context/UserContext'
import CourseForm from '@/components/admin/CourseForm'
import { FiPlus, FiEdit2, FiTrash2, FiLoader, FiMenu, FiSave } from 'react-icons/fi'

export default function AdminCoursesPage() {
  const { user, hydrated } = useUser()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)   // null | 'new' | course obj
  const [deleteId, setDeleteId] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [orderChanged, setOrderChanged] = useState(false)

  // Drag state (no external lib)
  const dragIdx = useRef(null)
  const dragOverIdx = useRef(null)

  const getHeaders = useCallback(() => ({
    'x-user-role': user?.role || '',
    'x-user-email': user?.email || '',
  }), [user])

  const fetchCourses = useCallback(async () => {
    if (!hydrated) return
    setLoading(true)
    try {
      const res = await fetch('/api/courses', { headers: getHeaders() })
      const json = await res.json()
      if (json.success) setCourses(json.data)
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }, [hydrated, getHeaders])

  useEffect(() => { fetchCourses() }, [fetchCourses])

  /* ── Drag-to-reorder handlers ── */
  const onDragStart = (idx) => { dragIdx.current = idx }
  const onDragEnter = (idx) => { dragOverIdx.current = idx }
  const onDragEnd = () => {
    const from = dragIdx.current
    const to = dragOverIdx.current
    if (from === null || to === null || from === to) return
    const reordered = [...courses]
    const [moved] = reordered.splice(from, 1)
    reordered.splice(to, 0, moved)
    setCourses(reordered)
    setOrderChanged(true)
    dragIdx.current = null
    dragOverIdx.current = null
  }

  /* ── Save reordered order to DB ── */
  const saveOrder = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/courses', {
        method: 'PATCH',
        headers: { ...getHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds: courses.map(c => c._id) }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setOrderChanged(false)
    } catch (e) { alert(e.message) }
    finally { setSaving(false) }
  }

  /* ── Delete ── */
  const handleDelete = async () => {
    if (!deleteId) return
    setDeleteLoading(true)
    try {
      const res = await fetch(`/api/courses/${deleteId}`, { method: 'DELETE', headers: getHeaders() })
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setDeleteId(null)
      fetchCourses()
    } catch (e) { alert(e.message) }
    finally { setDeleteLoading(false) }
  }

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Courses</h1>
          <p className="text-ink-500 text-sm mt-0.5">Drag rows to reorder how courses appear on the site.</p>
        </div>
        <div className="flex items-center gap-3">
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
            <FiPlus className="w-4 h-4" /> Add Course
          </button>
        </div>
      </div>

      {error && <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-200 mb-4">{error}</div>}

      {/* Course list */}
      <div className="bg-white border border-ink-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <FiLoader className="w-6 h-6 animate-spin text-ink-500" />
          </div>
        ) : courses.length === 0 ? (
          <p className="text-center text-ink-500 py-12 text-sm">No courses yet. Add one above.</p>
        ) : (
          <table className="w-full">
            <thead className="border-b border-ink-200">
              <tr>
                <th className="w-10 px-4 py-3" />
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">#</th>
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">Course Name</th>
                <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-500">Slug</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-ink-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, idx) => (
                <tr
                  key={course._id}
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
                  <td className="px-4 py-3 font-medium text-ink-900">{course.name}</td>
                  <td className="px-4 py-3 text-ink-500 font-mono text-xs">{course.slug}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setEditing(course)}
                        className="rounded-md p-1.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
                        title="Edit"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteId(course._id)}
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
        <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-ink-200 rounded-xl p-6 w-full max-w-md shadow-card-hover">
            <h2 className="mb-5 text-base font-semibold text-ink-900">
              {editing === 'new' ? 'Add Course' : `Edit: ${editing.name}`}
            </h2>
            <CourseForm
              initial={editing === 'new' ? {} : editing}
              isNew={editing === 'new'}
              endpoint="/api/courses"
              headers={getHeaders()}
              onSuccess={() => { setEditing(null); fetchCourses() }}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-ink-200 rounded-xl p-6 w-full max-w-sm shadow-card-hover">
            <h2 className="mb-2 text-base font-semibold text-ink-900">Delete Course?</h2>
            <p className="text-ink-500 text-sm mb-6">This will permanently delete the course. Modules and articles under it will remain but become unlinked.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-ink-300 bg-white px-3.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-40">Cancel</button>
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
