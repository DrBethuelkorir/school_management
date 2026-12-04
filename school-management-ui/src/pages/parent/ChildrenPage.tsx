import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { children } from '../../data/mocks'
import { childResults, gradeFor, toneFor } from '../../data/rolePages'

export default function ChildrenPage() {
  const [selected, setSelected] = useState(children[0].id)
  const child = children.find((c) => c.id === selected)!
  const results = childResults[selected] ?? []

  return (
    <>
      <PageHeader title="My Children" subtitle="Select a child to see their details and latest results." />

      <div className="grid gap-4 md:grid-cols-2">
        {children.map((c) => {
          const active = c.id === selected
          return (
            <button
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`flex items-center gap-4 rounded-lg border bg-white p-5 text-left transition
                ${active ? 'border-brand-600 ring-2 ring-brand-100' : 'border-slate-200 hover:border-brand-500'}`}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 text-lg font-semibold text-brand-700">
                {c.name[0]}
              </span>
              <div>
                <p className="font-semibold text-ink">{c.name}</p>
                <p className="text-sm text-muted">Adm No. {c.adm} · {c.class}</p>
                <p className="text-sm text-muted">{c.dorm}</p>
              </div>
            </button>
          )
        })}
      </div>

      <Card title={`${child.name}: latest results`} className="mt-6" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Subject</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="px-5 py-3 font-medium">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((r) => (
                <tr key={r.subject} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-ink">{r.subject}</td>
                  <td className="px-5 py-3 text-slate-600">{r.score}%</td>
                  <td className="px-5 py-3"><Badge tone={toneFor(r.score)}>{gradeFor(r.score)}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}