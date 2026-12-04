import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { resultsByTerm, gradeFor, toneFor } from '../../data/rolePages'

export default function ResultsPage() {
  const terms = Object.keys(resultsByTerm)
  const [term, setTerm] = useState(terms[terms.length - 1])
  const results = resultsByTerm[term]

  const total = results.reduce((s, r) => s + r.score, 0)
  const average = Math.round(total / results.length)
  const best = results.reduce((a, b) => (b.score > a.score ? b : a))

  const summary = [
    { label: 'Mean score', value: `${average}%` },
    { label: 'Mean grade', value: gradeFor(average) },
    { label: 'Total marks', value: `${total}/${results.length * 100}` },
    { label: 'Best subject', value: best.subject },
  ]

  return (
    <>
      <PageHeader
        title="Results"
        subtitle="Your performance per term."
        action={
          <div className="flex rounded border border-slate-300 bg-white p-0.5">
            {terms.map((t) => (
              <button
                key={t}
                onClick={() => setTerm(t)}
                className={`rounded px-3 py-1.5 text-sm font-medium ${
                  t === term ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      />

      <dl className="grid grid-cols-2 rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white lg:grid-cols-4">
        {summary.map((s) => (
          <div key={s.label} className="px-5 py-4">
            <dt className="text-xs uppercase tracking-wide text-muted">{s.label}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-brand-700">{s.value}</dd>
          </div>
        ))}
      </dl>

      <Card title={`${term} results`} className="mt-6" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Subject</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">Progress</th>
                <th className="px-5 py-3 font-medium">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((r) => (
                <tr key={r.subject} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-ink">{r.subject}</td>
                  <td className="px-5 py-3 text-slate-600">{r.score}%</td>
                  <td className="hidden w-1/3 px-5 py-3 sm:table-cell">
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-brand-600" style={{ width: `${r.score}%` }} />
                    </div>
                  </td>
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