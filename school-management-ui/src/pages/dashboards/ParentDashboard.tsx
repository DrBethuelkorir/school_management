import { GraduationCap, Wallet, CircleCheck } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { useAuth } from '../../context/AuthContext'
import { children, feeSummary, notices } from '../../data/mocks'

const kes = (n: number) => `KES ${n.toLocaleString()}`

export default function ParentDashboard() {
  const { user } = useAuth()
  const totalBalance = feeSummary.reduce((s, f) => s + (f.total - f.paid), 0)
  const totalPaid = feeSummary.reduce((s, f) => s + f.paid, 0)

  return (
    <>
      <PageHeader title="Parent Dashboard" subtitle={`Welcome back, ${user?.name}. Follow your sons' progress here.`} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Children in school" value={children.length} icon={GraduationCap} />
        <StatCard label="Total fees paid" value={kes(totalPaid)} icon={CircleCheck} />
        <StatCard label="Outstanding balance" value={kes(totalBalance)} icon={Wallet} />
      </div>

      <h2 className="mb-3 mt-8 text-[15px] font-semibold text-brand-700">My children</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {children.map((c) => (
          <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">
                  {c.name[0]}
                </span>
                <div>
                  <p className="font-semibold text-ink">{c.name}</p>
                  <p className="text-xs text-muted">Adm No. {c.adm}</p>
                </div>
              </div>
              <Badge tone={c.average >= 70 ? 'green' : 'blue'}>{`${c.average}% avg`}</Badge>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
              <div>
                <dt className="text-xs text-muted">Class</dt>
                <dd className="font-medium text-ink">{c.class}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Dorm</dt>
                <dd className="font-medium text-ink">{c.dorm}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Fee statements" noPadding>
          <div className="divide-y divide-slate-100">
            {feeSummary.map((f) => {
              const balance = f.total - f.paid
              const pct = Math.round((f.paid / f.total) * 100)
              return (
                <div key={f.id} className="px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink">{f.child}</span>
                    <Badge tone={balance === 0 ? 'green' : 'amber'}>{balance === 0 ? 'Cleared' : `Balance ${kes(balance)}`}</Badge>
                  </div>
                  <div className="mt-2.5 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-1.5 text-xs text-muted">{kes(f.paid)} of {kes(f.total)} paid</p>
                </div>
              )
            })}
          </div>
        </Card>

        <Card title="School notices" noPadding>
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