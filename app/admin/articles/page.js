'use client'

import AdminTable from '@/components/admin/AdminTable'
import ArticleForm from '@/components/admin/ArticleForm'

const columns = [
  { key: 'title', label: 'Article Title', render: v => <span className="font-medium text-ink-900">{v}</span> },
  { key: 'difficulty', label: 'Level', render: v => {
    const colors = { Beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200', Intermediate: 'bg-amber-50 text-amber-700 ring-amber-200', Advanced: 'bg-red-50 text-red-700 ring-red-200' }
    return <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset ${colors[v] || 'bg-ink-100 text-ink-500 ring-ink-200'}`}>{v}</span>
  }},
  { key: 'time', label: 'Duration' },
  { key: 'featured', label: 'Featured', render: v => (v ? <span className="inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset bg-emerald-50 text-emerald-700 ring-emerald-200">Featured</span> : <span className="text-xs text-ink-500">—</span>) },
]

export default function AdminArticlesPage() {
  return (
    <AdminTable
      title="Articles"
      endpoint="/api/articles"
      columns={columns}
      idField="slug"
      rowIdentifier={(r) => r.title}
      renderForm={(props) => <ArticleForm {...props} />}
    />
  )
}
