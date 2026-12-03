import { Link } from 'react-router-dom'
import { GraduationCap, Users, UserRound, BookOpen, UserPlus, Building2, Home, ArrowRight } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { useAuth } from '../../context/AuthContext'
import { adminStats, studentsPerClass, recentStudents, dorms, notices } from '../../data/mocks'

const quickActions = [
  { label: 'Register student', to: '/admin/students', icon: UserPlus },
  { label: 'Manage teachers', to: '/admin/teachers', icon: Users },
  { label: 'Manage classes', to: '/admin/classes', icon: BookOpen },
  { label: 'Departments', to: '/admin/departments', icon: Building2 },
  { label: 'Dorm allocation', to: '/admin/dorms', icon: Home },
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const maxClass = Math.max(...studentsPerClass.map((c) => c.total))

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle={`Welcome back, ${user?.name}. Here is an overview of the school.`}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Students" value={adminStats.students.toLocaleString()} icon={GraduationCap} />
        <StatCard label="Teachers" value={adminStats.teachers} icon={Users} />
        <StatCard label="Support staff" value={adminStats.staff} icon={UserRound} />
        <StatCard label="Classes & streams" value={adminStats.classes} icon={BookOpen} />
      </div>

      {/* Chart + quick actions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Students per form" className="lg:col-span-2">
          <div className="space-y-4">
            {studentsPerClass.map((c) => (
              <div key={c.name} className="flex items-center gap-4">
                <span className="w-16 text-sm text-slate-600">{c.name}</span>
                <div className="h-3 flex-1 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-brand-600"
                    style={{ width: `${(c.total / maxClass) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right text-sm font-medium text-ink">{c.total}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Quick actions" noPadding>
          <ul className="divide-y divide-slate-100">
            {quickActions.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <Link to={to} className="flex items-center justify-between px-5 py-3 text-sm hover:bg-slate-50">
                  <span className="flex items-center gap-3 text-slate-700">
                    <Icon size={17} className="text-brand-600" /> {label}
                  </span>
                  <ArrowRight size={15} className="text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Recent students */}
      <Card
        title="Recently registered students"
        className="mt-6"
        noPadding
        action={<Link to="/admin/students" className="text-sm font-medium text-brand-600 hover:underline">View all</Link>}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Adm No.</th>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Stream</th>
                <th className="px-5 py-3 font-medium">Age</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentStudents.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-slate-600">{s.adm}</td>
                  <td className="px-5 py-3 font-medium text-ink">{s.firstName} {s.lastName}</td>
                  <td className="px-5 py-3 text-slate-600">{s.stream}</td>
                  <td className="px-5 py-3 text-slate-600">{s.age}</td>
                  <td className="px-5 py-3">
                    <Badge tone={s.status === 'Active' ? 'green' : 'amber'}>{s.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Dorms + notices */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Dorm occupancy">
          <div className="space-y-4">
            {dorms.map((d) => {
              const pct = Math.round((d.occupied / d.capacity) * 100)
              return (
                <div key={d.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-slate-700">{d.name}</span>
                    <span className="text-muted">{d.occupied}/{d.capacity} ({pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full ${pct >= 95 ? 'bg-red-500' : 'bg-accent'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card title="Latest notices" noPadding>
          <ul className="divide-y divide-slate-100">
            {notices.map((n) => (
              <li key={n.id} className="px-5 py-3.5">
                <p className="text-sm font-medium text-ink">{n.title}</p>
                <p className="mt-0.5 text-xs text-muted">{n.date}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}