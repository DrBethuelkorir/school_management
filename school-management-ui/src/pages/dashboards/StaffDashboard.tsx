import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { useAuth } from '../../context/AuthContext'
import { staffProfile, departmentColleagues, staffTasks, notices } from '../../data/mocks'

export default function StaffDashboard() {
  const { user } = useAuth()

  const profileItems = [
    { label: 'Staff ID', value: staffProfile.staffId },
    { label: 'Position', value: staffProfile.position },
    { label: 'Department', value: staffProfile.department },
  ]

  return (
    <>
      <PageHeader title="Staff Dashboard" subtitle={`Welcome back, ${user?.name}.`} />

      <dl className="grid grid-cols-1 rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white sm:grid-cols-3">
        {profileItems.map((p) => (
          <div key={p.label} className="px-5 py-4">
            <dt className="text-xs uppercase tracking-wide text-muted">{p.label}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-brand-700">{p.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card title="My tasks" className="lg:col-span-3" noPadding>
          <ul className="divide-y divide-slate-100">
            {staffTasks.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium text-ink">{t.title}</p>
                  <p className="mt-0.5 text-xs text-muted">Due {t.due}</p>
                </div>
                <Badge tone={t.status === 'Done' ? 'green' : 'amber'}>{t.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={`${staffProfile.department} department`} className="lg:col-span-2" noPadding>
          <ul className="divide-y divide-slate-100">
            {departmentColleagues.map((c) => (
              <li key={c.id} className="flex items-center gap-3 px-5 py-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                  {c.name.split(' ').pop()?.[0]}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{c.name}</p>
                  <p className="text-xs text-muted">{c.role}</p>
                </div>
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