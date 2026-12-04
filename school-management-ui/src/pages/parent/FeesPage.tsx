import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { feeStatements } from '../../data/rolePages'

const kes = (n: number) => `KES ${n.toLocaleString()}`

export default function FeesPage() {
  const [selected, setSelected] = useState(feeStatements[0].childId)
  const st = feeStatements.find((f) => f.childId === selected)!

  const total = st.items.reduce((s, i) => s + i.amount, 0)
  const paid = st.payments.reduce((s, p) => s + p.amount, 0)
  const balance = total - paid

  return (
    <>
      <PageHeader
        title="Fees"
        subtitle="Fee structure, payments and balance per child."
        action={
          <select
            value={selected}
            onChange={(e) => setSelected(Number(e.target.value))}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600"
          >
            {feeStatements.map((f) => <option key={f.childId} value={f.childId}>{f.child}</option>)}
          </select>
        }
      />

      <dl className="grid grid-cols-1 rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white sm:grid-cols-3">
        {[
          { label: 'Total fees', value: kes(total) },
          { label: 'Amount paid', value: kes(paid) },
          { label: 'Balance', value: kes(balance) },
        ].map((s) => (
          <div key={s.label} className="px-5 py-4">
            <dt className="text-xs uppercase tracking-wide text-muted">{s.label}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-brand-700">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Fee structure" noPadding>
          <ul className="divide-y divide-slate-100">
            {st.items.map((i) => (
              <li key={i.item} className="flex justify-between px-5 py-3 text-sm">
                <span className="text-slate-700">{i.item}</span>
                <span className="font-medium text-ink">{kes(i.amount)}</span>
              </li>
            ))}
            <li className="flex justify-between bg-slate-50 px-5 py-3 text-sm font-semibold text-brand-700">
              <span>Total</span><span>{kes(total)}</span>
            </li>
          </ul>
        </Card>

        <Card
          title="Payment history"
          noPadding
          action={<Badge tone={balance === 0 ? 'green' : 'amber'}>{balance === 0 ? 'Cleared' : 'Balance due'}</Badge>}
        >
          <ul className="divide-y divide-slate-100">
            {st.payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">{kes(p.amount)}</p>
                  <p className="text-xs text-muted">{p.date} · {p.method} · {p.ref}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}