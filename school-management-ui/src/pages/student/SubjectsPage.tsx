import PageHeader from '../../components/ui/PageHeader'
import { studentSubjects } from '../../data/mocks'

export default function SubjectsPage() {
  return (
    <>
      <PageHeader title="My Subjects" subtitle="Subjects you are taking this year and who teaches them." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {studentSubjects.map((s) => (
          <div key={s.id} className="rounded-lg border border-slate-200 border-t-2 border-t-accent bg-white p-5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 font-semibold text-brand-600">
              {s.name[0]}
            </span>
            <h3 className="mt-4 text-base font-semibold text-brand-700">{s.name}</h3>
            <p className="mt-1 text-sm text-muted">Teacher: {s.teacher}</p>
          </div>
        ))}
      </div>
    </>
  )
}