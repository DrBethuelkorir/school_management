import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import Badge from '../../components/ui/Badge'
import { noticesFull, noticeCategories } from '../../data/rolePages'

const tones = { General: 'blue', Academic: 'green', Finance: 'amber', Staff: 'red' } as const

export default function NoticesPage() {
  const [category, setCategory] = useState('All')
  const list = category === 'All' ? noticesFull : noticesFull.filter((n) => n.category === category)

  return (
    <>
      <PageHeader title="Notices" subtitle="Announcements from the school administration." />

      <div className="mb-5 flex flex-wrap gap-2">
        {noticeCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              c === category
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-300 bg-white text-slate-600 hover:border-brand-500'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {list.map((n) => (
          <article key={n.id} className="rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-brand-700">{n.title}</h3>
              <Badge tone={tones[n.category as keyof typeof tones]}>{n.category}</Badge>
            </div>
            <p className="mt-0.5 text-xs text-muted">{n.date}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{n.body}</p>
          </article>
        ))}
        {list.length === 0 && <p className="py-10 text-center text-muted">No notices in this category.</p>}
      </div>
    </>
  )
}