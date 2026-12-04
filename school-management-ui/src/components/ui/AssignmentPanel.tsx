import { useState } from 'react'
import { CircleAlert, CircleCheck, UserMinus, UserPlus } from 'lucide-react'
import Card from './Card'
import type { Person, Target } from '../../data/assignments'

interface Props {
  singular: string                // "student", "teacher"...
  targetLabel: string             // "dorm", "stream", "department"
  targets: Target[]
  people: Person[]
  initial: Record<number, number[]>
  mode: 'transfer' | 'strict'     // transfer: moving is allowed, strict: must be unassigned first
}

type Message = { type: 'success' | 'error'; text: string } | null

export default function AssignmentPanel({ singular, targetLabel, targets, people, initial, mode }: Props) {
  const [assignments, setAssignments] = useState(initial)
  const [selectedId, setSelectedId] = useState(targets[0].id)
  const [personId, setPersonId] = useState('')
  const [message, setMessage] = useState<Message>(null)

  const target = targets.find((t) => t.id === selectedId)!
  const memberIds = assignments[selectedId] ?? []
  const members = memberIds.map((id) => people.find((p) => p.id === id)!).filter(Boolean)

  const currentTargetOf = (pid: number) =>
    targets.find((t) => (assignments[t.id] ?? []).includes(pid))

  const candidates = people.filter((p) => !memberIds.includes(p.id))

  const assign = () => {
    const pid = Number(personId)
    if (!pid) return
    const person = people.find((p) => p.id === pid)!
    const current = currentTargetOf(pid)

    if (target.capacity && memberIds.length >= target.capacity) {
      setMessage({ type: 'error', text: `${target.name} is full (capacity ${target.capacity}).` })
      return
    }
    if (mode === 'strict' && current) {
      setMessage({ type: 'error', text: `${person.name} already belongs to ${current.name}. Remove them first.` })
      return
    }

    // TODO: call your API here (e.g. assign / transfer endpoint), then update state on success
    setAssignments((prev) => {
      const next = { ...prev }
      if (current) next[current.id] = (next[current.id] ?? []).filter((id) => id !== pid)
      next[selectedId] = [...(next[selectedId] ?? []), pid]
      return next
    })
    setMessage({
      type: 'success',
      text: current
        ? `${person.name} moved from ${current.name} to ${target.name}.`
        : `${person.name} added to ${target.name}.`,
    })
    setPersonId('')
  }

  const remove = (person: Person) => {
    // TODO: call your API here (remove endpoint), then update state on success
    setAssignments((prev) => ({ ...prev, [selectedId]: (prev[selectedId] ?? []).filter((id) => id !== person.id) }))
    setMessage({ type: 'success', text: `${person.name} removed from ${target.name}.` })
  }

  const selectTarget = (id: number) => { setSelectedId(id); setPersonId(''); setMessage(null) }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Targets */}
      <div className="space-y-3">
        {targets.map((t) => {
          const count = (assignments[t.id] ?? []).length
          const active = t.id === selectedId
          return (
            <button
              key={t.id}
              onClick={() => selectTarget(t.id)}
              className={`w-full rounded-lg border bg-white p-4 text-left transition
                ${active ? 'border-brand-600 ring-2 ring-brand-100' : 'border-slate-200 hover:border-brand-500'}`}
            >
              <p className="text-[15px] font-semibold text-brand-700">{t.name}</p>
              <p className="mt-0.5 text-sm text-muted">
                {count}{t.capacity ? ` / ${t.capacity}` : ''} {singular}{count === 1 ? '' : 's'}
              </p>
              {t.capacity && (
                <div className="mt-2 h-1.5 rounded-full bg-slate-100">
                  <div
                    className={`h-1.5 rounded-full ${count / t.capacity >= 0.95 ? 'bg-red-500' : 'bg-accent'}`}
                    style={{ width: `${Math.min(100, (count / t.capacity) * 100)}%` }}
                  />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Members */}
      <Card title={`${target.name}: ${singular}s`} className="lg:col-span-2" noPadding>
        <div className="border-b border-slate-200 p-5">
          <label htmlFor="assign" className="mb-1.5 block text-sm font-medium text-slate-700">
            Add a {singular} to this {targetLabel}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              id="assign"
              value={personId}
              onChange={(e) => setPersonId(e.target.value)}
              className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            >
              <option value="">Select {singular}…</option>
              {candidates.map((p) => {
                const current = currentTargetOf(p.id)
                return (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.detail}){current ? ` – in ${current.name}` : ''}
                  </option>
                )
              })}
            </select>
            <button
              onClick={assign}
              disabled={!personId}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
            >
              <UserPlus size={16} /> Assign
            </button>
          </div>

          {mode === 'transfer' && (
            <p className="mt-2 text-xs text-muted">Choosing someone already in another {targetLabel} will move them here.</p>
          )}

          {message && (
            <div
              className={`mt-3 flex items-start gap-2 rounded border px-3 py-2.5 text-sm ${
                message.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {message.type === 'success' ? <CircleCheck size={16} className="mt-0.5 shrink-0" /> : <CircleAlert size={16} className="mt-0.5 shrink-0" />}
              {message.text}
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Details</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-ink">{p.name}</td>
                  <td className="px-5 py-3 text-slate-600">{p.detail}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => remove(p)}
                      className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <UserMinus size={15} /> Remove
                    </button>
                  </td>
                </tr>
              ))}
              {members.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-10 text-center text-muted">
                    No {singular}s assigned to this {targetLabel} yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}