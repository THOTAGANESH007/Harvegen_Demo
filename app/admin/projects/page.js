'use client'

import AdminTable from '@/components/admin/AdminTable'
import ProjectForm from '@/components/admin/ProjectForm'

const columns = [
  { key: 'imageURL', label: '', render: (v) => v ? <img src={v} alt="" className="h-9 w-9 rounded-md border border-ink-200 object-cover" /> : <div className="h-9 w-9 rounded-md border border-ink-200 bg-ink-100" /> },
  { key: 'title', label: 'Title' },
  { key: 'slug', label: 'Slug', className: 'hidden 2xl:table-cell', render: v => <span className="font-mono text-xs text-ink-500">{v}</span> },
  { key: 'difficulty', label: 'Difficulty', render: v => {
    const colors = { beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200', intermediate: 'bg-amber-50 text-amber-700 ring-amber-200', advanced: 'bg-red-50 text-red-700 ring-red-200' }
    return <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${colors[v] || 'bg-ink-100 text-ink-500 ring-ink-200'}`}>{v}</span>
  }},
  { key: 'mcu', label: 'MCU' },
  { key: 'featured', label: 'Featured', render: v => (v ? <span className="inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset bg-emerald-50 text-emerald-700 ring-emerald-200">Featured</span> : <span className="text-xs text-ink-500">—</span>) },
]

export default function AdminProjectsPage() {
  return (
    <AdminTable
      title="Projects"
      endpoint="/api/projects"
      columns={columns}
      idField="slug"
      rowIdentifier={(r) => r.title}
      filterOptions={[
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
      ]}
      queryKey="difficulty"
      renderForm={(props) => <ProjectForm {...props} />}
    />
  )
}
