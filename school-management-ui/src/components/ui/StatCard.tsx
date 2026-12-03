import type { LucideIcon } from 'lucide-react'

interface Props { label: string; value: string | number; icon: LucideIcon; note?: string }

export default function StatCard({ label, value, icon: Icon, note }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
        <Icon size={22} />
      </span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-2xl font-semibold leading-tight text-ink">{value}</p>
        {note && <p className="mt-0.5 text-xs text-muted">{note}</p>}
      </div>
    </div>
  )
}