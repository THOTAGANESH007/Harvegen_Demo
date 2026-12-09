'use client'

import { useState, useRef } from 'react'
import { useUser } from '@/context/UserContext'
import { FiUploadCloud, FiX, FiCheck, FiLoader } from 'react-icons/fi'

/**
 * CloudinaryUploader
 * Renders a drag-and-drop upload zone. On file selection, uploads to /api/upload
 * and calls onUpload(url) with the resulting Cloudinary URL.
 */
export default function CloudinaryUploader({ onUpload, folder = 'harvegen', current = '', label = 'Upload Image' }) {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState(current)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const inputRef = useRef(null)

  const handleFile = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, WebP, etc.)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File must be under 5 MB')
      return
    }

    setError(null)
    setLoading(true)
    setSuccess(false)
    setPreview(URL.createObjectURL(file))

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', folder)

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'x-user-role': user?.role || '',
          'x-user-email': user?.email || '',
        },
        body: formData,
      })

      const json = await res.json()
      if (!json.success) throw new Error(json.error || 'Upload failed')

      onUpload(json.data.url)
      setSuccess(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-3">
      {label && <label className="mb-1.5 block text-xs font-medium text-ink-700">{label}</label>}

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="group relative cursor-pointer rounded-lg border border-dashed border-ink-300 bg-ink-50/60 p-6 transition-colors hover:border-primary-300 hover:bg-ink-50"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="h-40 w-full rounded-md object-cover" />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setPreview(''); onUpload('') }}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-ink-950/50 text-white backdrop-blur transition-colors hover:bg-red-600 hover:text-white"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-center py-4">
            <FiUploadCloud className="mx-auto mb-3 h-8 w-8 text-ink-500 transition-colors group-hover:text-ink-700" />
            <p className="text-ink-500 text-sm">
              Drag & drop an image here, or <span className="text-primary-600 font-medium">click to browse</span>
            </p>
            <p className="text-ink-500 text-xs mt-1">JPG, PNG, WebP · Max 5 MB</p>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-white/70">
            <FiLoader className="h-6 w-6 animate-spin text-ink-700" />
          </div>
        )}
      </div>

      {success && (
        <div className="flex items-center gap-2 text-emerald-700 text-sm">
          <FiCheck className="w-4 h-4" /> Uploaded to Cloudinary successfully
        </div>
      )}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </div>
  )
}
