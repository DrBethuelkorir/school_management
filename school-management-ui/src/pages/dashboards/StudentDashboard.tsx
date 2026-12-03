import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { useAuth } from '../../context/AuthContext'
import { studentProfile, studentSubjects, studentResults, notices } from '../../data/mocks'

export default function StudentDashboard() {
  const { user } = useAuth()
  const average = Math.round(studentResults.reduce((s, r) => s + r.score, 0) / studentResults.length)

  const profileItems = [
    { label: 'Admission No.', value: studentProfile.adm },
    { label: 'Class', value: `${studentProfile.class} ${studentProfile.stream}` },
    { label: 'Dorm', value: studentProfile.dorm },
    { label: 'Class teacher', value: studentProfile.classTeacher },
  ]

  return (
    <>
      <PageHeader title="Student Dashboard" subtitle={`Welcome back, ${user?.name}.`} />

      {/* Profile strip */}
      <dl className="grid grid-cols-2 rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white lg:grid-cols-5">
        {profileItems.map((p) => (
          <div key={p.label} className="px-5 py-4">
            <dt className="text-xs uppercase tracking-wide text-muted">{p.label}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-brand-700">{p.value}</dd>
          </div>
        ))}
        <div className="px-5 py-4">
          <dt className="text-xs uppercase tracking-wide text-muted">Term average</dt>
          <dd className="mt-1 text-[15px] font-semibold text-brand-700">{average}%</dd>
        </div>
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Latest results" noPadding>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Subject</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="px-5 py-3 font-medium">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentResults.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-ink">{r.subject}</td>
                  <td className="px-5 py-3 text-slate-600">{r.score}%</td>
                  <td className="px-5 py-3">
                    <Badge tone={r.score >= 75 ? 'green' : r.score >= 60 ? 'blue' : 'amber'}>{r.grade}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="My subjects" noPadding>
          <ul className="divide-y divide-slate-100">
            {studentSubjects.map((s) => (
              <li key={s.id} className="flex items-center justify-between px-5 py-3">
                <span className="text-sm font-medium text-ink">{s.name}</span>
                <span className="text-sm text-muted">{s.teacher}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Notices" className="mt-6" noPadding>
        <ul className="divide-y divide-slate-100">
          {notices.map((n) => (
            <li key={n.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <p className="text-sm font-medium text-ink">{n.title}</p>
              <span className="shrink-0 text-xs text-muted">{n.date}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}