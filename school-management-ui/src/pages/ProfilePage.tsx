import { useState, type FormEvent } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { ROLE_LABELS } from '../utils/constants'
import type { Role } from '../types'

// TODO: replace with the real details of the logged-in user from your API
const extraDetails: Record<Role, [string, string][]> = {
  admin: [['Position', 'School Administrator']],
  teacher: [['Teacher ID', 'TSC-1021'], ['Subjects', 'Mathematics, Physics']],
  student: [['Admission No.', '4521'], ['Class', 'Form 2 West'], ['Dorm', 'Mandela House']],
  parent: [['Phone', '0712 000 111'], ['Children in school', '2']],
  staff: [['Staff ID', 'ST-018'], ['Department', 'Sciences']],
}

const inputCls =
  'w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 ' +
  'focus:border-brand-600 focus:ring-2 focus:ring-brand-100'

export default function ProfilePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [form, setForm] = useState({ current: '', next: '', confirm: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!user) return null

  const details: [string, string][] = [
    ['Full name', user.name],
    ['Email', user.email],
    ['Role', ROLE_LABELS[user.role]],
    ...extraDetails[user.role],
  ]

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.current) errs.current = 'Enter your current password'
    if (form.next.length < 6) errs.next = 'Use at least 6 characters'
    else if (form.next === form.current) errs.next = 'New password must be different'
    if (form.confirm !== form.next) errs.confirm = 'Passwords do not match'
    setErrors(errs)
    if (Object.keys(errs).length) return

    // TODO: call your change-password API here
    setForm({ current: '', next: '', confirm: '' })
    toast('Password changed successfully')
  }

  const passwordFields = [
    { key: 'current', label: 'Current password' },
    { key: 'next', label: 'New password' },
    { key: 'confirm', label: 'Confirm new password' },
  ] as const

  return (
    <>
      <PageHeader title="My Profile" subtitle="Your account details and password." />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card title="Account details" className="lg:col-span-3">
          <div className="mb-5 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-xl font-semibold uppercase text-brand-700">
              {user.name[0]}
            </span>
            <div>
              <p className="text-base font-semibold capitalize text-ink">{user.name}</p>
              <p className="text-sm text-muted">{ROLE_LABELS[user.role]}</p>
            </div>
          </div>

          <dl className="divide-y divide-slate-100 border-t border-slate-100">
            {details.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted">To change these details, contact the school administrator.</p>
        </Card>

        <Card title="Change password" className="lg:col-span-2">
          <form onSubmit={submit} noValidate className="space-y-4">
            {passwordFields.map((f) => (
              <div key={f.key}>
                <label htmlFor={f.key} className="mb-1.5 block text-sm font-medium text-slate-700">{f.label}</label>
                <input
                  id={f.key}
                  type="password"
                  autoComplete={f.key === 'current' ? 'current-password' : 'new-password'}
                  value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className={inputCls}
                />
                {errors[f.key] && <p className="mt-1 text-xs text-red-600">{errors[f.key]}</p>}
              </div>
            ))}
            <button type="submit" className="w-full rounded bg-brand-600 py-2.5 text-sm font-medium text-white hover:bg-brand-700">
              Update password
            </button>
          </form>
        </Card>
      </div>
    </>
  )
}