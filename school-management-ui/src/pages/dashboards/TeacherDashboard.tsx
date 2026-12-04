import { BookOpen, GraduationCap, Library, CalendarClock } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import { studentsData } from '../../data/adminLists'
import { useAuth } from '../../context/AuthContext'
import { teacherStats, todaySchedule, teacherClasses, notices } from '../../data/mocks'

export default function TeacherDashboard() {
  const { user } = useAuth()
  // TODO: from your API. Set to null if this teacher is not a class teacher.
const classTeacherOf: string | null = 'Form 1 East'
const myStream = classTeacherOf ? studentsData.filter((s) => s.stream === classTeacherOf) : []

  return (
    <>
      <PageHeader title="Teacher Dashboard" subtitle={`Welcome back, ${user?.name}. Here is your day at a glance.`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="My classes" value={teacherStats.classes} icon={BookOpen} />
        <StatCard label="Subjects taught" value={teacherStats.subjects} icon={Library} />
        <StatCard label="Total students" value={teacherStats.students} icon={GraduationCap} />
        <StatCard label="Lessons today" value={teacherStats.lessonsToday} icon={CalendarClock} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card title="Today's timetable" className="lg:col-span-2" noPadding>
          <ul className="divide-y divide-slate-100">
            {todaySchedule.map((l) => (
              <li key={l.id} className="flex items-start gap-4 px-5 py-3.5">
                <span className="w-24 shrink-0 text-xs font-medium text-brand-600">{l.time}</span>
                <div>
                  <p className="text-sm font-medium text-ink">{l.subject}</p>
                  <p className="text-xs text-muted">{l.class}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="My classes" className="lg:col-span-3" noPadding>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Class</th>
                  <th className="px-5 py-3 font-medium">Subject</th>
                  <th className="px-5 py-3 font-medium">Students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teacherClasses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-ink">{c.name}</td>
                    <td className="px-5 py-3 text-slate-600">{c.subject}</td>
                    <td className="px-5 py-3 text-slate-600">{c.students}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      {classTeacherOf && (
  <Card title={`Class teacher: ${classTeacherOf}`} className="mt-6" noPadding
        action={<span className="text-sm text-muted">{myStream.length} students</span>}>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-5 py-3 font-medium">Adm No.</th>
            <th className="px-5 py-3 font-medium">Name</th>
            <th className="px-5 py-3 font-medium">Dorm</th>
            <th className="px-5 py-3 font-medium">Guardian</th>
            <th className="px-5 py-3 font-medium">Guardian phone</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {myStream.map((s) => (
            <tr key={s.id} className="hover:bg-slate-50">
              <td className="px-5 py-3 text-slate-600">{s.adm}</td>
              <td className="px-5 py-3 font-medium text-ink">{s.firstName} {s.lastName}</td>
              <td className="px-5 py-3 text-slate-600">{s.dorm}</td>
              <td className="px-5 py-3 text-slate-600">{s.guardian}</td>
              <td className="px-5 py-3 text-slate-600">{s.guardianPhone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
)}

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