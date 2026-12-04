import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import { teacherClasses } from '../../data/mocks'
import { studentsData } from '../../data/adminLists'

export default function TeacherClassesPage() {
  const [selected, setSelected] = useState(teacherClasses[0].id)
  const current = teacherClasses.find((c) => c.id === selected)!
  // Mock roster: replace with the real students of the selected class
  const roster = studentsData.slice(0, 8)

  return (
    <>
      <PageHeader title="My Classes" subtitle="Classes you teach this term. Select one to see its students." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teacherClasses.map((c) => {
          const active = c.id === selected
          return (
            <button
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`rounded-lg border bg-white p-5 text-left transition
                ${active ? 'border-brand-600 ring-2 ring-brand-100' : 'border-slate-200 hover:border-brand-500'}`}
            >
              <p className="text-base font-semibold text-brand-700">{c.name}</p>
              <p className="mt-1 text-sm text-muted">{c.subject}</p>
              <p className="mt-3 text-sm text-slate-700">{c.students} students</p>
            </button>
          )
        })}
      </div>

      <Card title={`${current.name} · ${current.subject} (class list)`} className="mt-6" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">#</th>
                <th className="px-5 py-3 font-medium">Adm No.</th>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Age</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roster.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-muted">{i + 1}</td>
                  <td className="px-5 py-3 text-slate-600">{s.adm}</td>
                  <td className="px-5 py-3 font-medium text-ink">{s.firstName} {s.lastName}</td>
                  <td className="px-5 py-3 text-slate-600">{s.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}