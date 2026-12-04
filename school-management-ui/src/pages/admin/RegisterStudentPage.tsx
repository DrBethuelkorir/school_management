import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CircleCheck, Info, Plus, Trash2 } from 'lucide-react'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { studentsData, dormsData } from '../../data/adminLists'
import { classOptions, streamOptions, parentsData } from '../../data/registration'
import type { GuardianInput, StudentRegistration } from '../../types'

type Errors = Record<string, string>

interface GuardianForm {
  mode: 'new' | 'existing'
  existingId: string
  firstName: string
  lastName: string
  relationshipWithStudent: string
  phoneNumber: string
  email: string
  address: string
  password: string
}

const emptyGuardian = (): GuardianForm => ({
  mode: 'new', existingId: '', firstName: '', lastName: '',
  relationshipWithStudent: '', phoneNumber: '', email: '', address: '', password: '',
})

const emailOk = (v: string) => /^\S+@\S+\.\S+$/.test(v)

const inputCls =
  'w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 ' +
  'focus:border-brand-600 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-100'

function Field({ label, error, required, full, children }: {
  label: string; error?: string; required?: boolean; full?: boolean; children: ReactNode
}) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}{required && <span className="text-red-500"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export default function RegisterStudentPage() {
  const [s, setS] = useState({
    firstName: '', lastName: '', age: '', email: '', password: '', classId: '', streamId: '', dormId: '',
  })
  const [guardians, setGuardians] = useState<GuardianForm[]>([emptyGuardian()])
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState<{ adm: string; name: string; stream: string; teacher: string; dorm: string } | null>(null)

  const update = (patch: Partial<typeof s>) => setS((prev) => ({ ...prev, ...patch }))
  const patchGuardian = (i: number, patch: Partial<GuardianForm>) =>
    setGuardians((gs) => gs.map((g, idx) => (idx === i ? { ...g, ...patch } : g)))

  const cls = classOptions.find((c) => String(c.id) === s.classId)
  const streams = streamOptions.filter((x) => String(x.classId) === s.classId)
  const stream = streamOptions.find((x) => String(x.id) === s.streamId)
  const dorms = dormsData.map((d) => ({ id: d.id, name: String(d.name), free: Number(d.capacity) - Number(d.occupied) }))
  const dorm = dorms.find((d) => String(d.id) === s.dormId)

  const validate = () => {
    const e: Errors = {}
    const req = (key: string, value: string, label: string) => {
      if (!value.trim()) e[key] = `${label} is required`
    }
    req('firstName', s.firstName, 'First name')
    req('lastName', s.lastName, 'Last name')
    if (!s.age || Number(s.age) < 10 || Number(s.age) > 25) e.age = 'Enter a valid age'
    if (!emailOk(s.email)) e.email = 'Enter a valid email address'
    if (s.password.length < 6) e.password = 'Use at least 6 characters'
    req('classId', s.classId, 'Class')
    req('streamId', s.streamId, 'Stream')
    req('dormId', s.dormId, 'Dorm')

    guardians.forEach((g, i) => {
      const p = `g${i}.`
      if (g.mode === 'existing') {
        req(p + 'existingId', g.existingId, 'Parent / guardian')
        return
      }
      req(p + 'firstName', g.firstName, 'First name')
      req(p + 'lastName', g.lastName, 'Last name')
      req(p + 'relationshipWithStudent', g.relationshipWithStudent, 'Relationship')
      req(p + 'phoneNumber', g.phoneNumber, 'Phone number')
      if (!emailOk(g.email)) e[p + 'email'] = 'Enter a valid email address'
      if (g.password.length < 6) e[p + 'password'] = 'Use at least 6 characters'
    })
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return

    const payload: StudentRegistration = {
      firstName: s.firstName.trim(),
      lastName: s.lastName.trim(),
      age: Number(s.age),
      email: s.email.trim(),
      password: s.password,
      dormId: Number(s.dormId),
      streamId: Number(s.streamId),
      guardians: guardians.map((g): GuardianInput =>
        g.mode === 'existing'
          ? { existingParentId: Number(g.existingId) }
          : {
              firstName: g.firstName.trim(), lastName: g.lastName.trim(),
              relationshipWithStudent: g.relationshipWithStudent, phoneNumber: g.phoneNumber.trim(),
              email: g.email.trim(), address: g.address.trim(), password: g.password,
            },
      ),
    }

    // TODO: send `payload` to your register-student endpoint.
    // The backend generates the admission number and returns it; show that value below.
    const adm = String(Math.max(...studentsData.map((r) => Number(r.adm))) + 1) // mock only

    const first = guardians[0]
    const existing = parentsData.find((p) => String(p.id) === first.existingId)
    const guardianName = first.mode === 'existing' && existing
      ? `${existing.firstName} ${existing.lastName}`
      : `${first.firstName.trim()} ${first.lastName.trim()}`
    const guardianPhone = first.mode === 'existing' && existing ? existing.phoneNumber : first.phoneNumber.trim()

    // Mock only: lets the new student show in the Students list until the real API is connected
    studentsData.unshift({
      id: Math.max(...studentsData.map((r) => r.id)) + 1,
      adm, firstName: payload.firstName, lastName: payload.lastName, email: payload.email, age: payload.age,
      stream: `${cls!.name} ${stream!.name}`, dorm: dorm!.name, guardian: guardianName, guardianPhone,
    })

    setDone({
      adm,
      name: `${payload.firstName} ${payload.lastName}`,
      stream: `${cls!.name} ${stream!.name}`,
      teacher: stream!.teacher ?? 'Not assigned yet',
      dorm: dorm!.name,
    })
  }

  const reset = () => {
    setS({ firstName: '', lastName: '', age: '', email: '', password: '', classId: '', streamId: '', dormId: '' })
    setGuardians([emptyGuardian()])
    setErrors({})
    setDone(null)
  }

  /* ---------- Success screen ---------- */
  if (done) {
    return (
      <>
        <PageHeader title="Student registered" />
        <Card>
          <div className="flex items-start gap-3">
            <CircleCheck size={22} className="mt-0.5 text-emerald-600" />
            <div>
              <p className="text-[15px] font-semibold text-ink">{done.name} has been registered successfully.</p>
              <p className="mt-1 text-sm text-muted">The parent / guardian accounts have been created or linked.</p>
            </div>
          </div>
          <dl className="mt-5 grid gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 sm:grid-cols-4">
            {[
              ['Admission number', done.adm], ['Class & stream', done.stream],
              ['Class teacher', done.teacher], ['Dorm', done.dorm],
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-muted">{k}</dt>
                <dd className="mt-1 text-[15px] font-semibold text-brand-700">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={reset} className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
              Register another student
            </button>
            <Link to="/admin/students" className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Back to students
            </Link>
          </div>
        </Card>
      </>
    )
  }

  /* ---------- Form ---------- */
  return (
    <>
      <Link to="/admin/students" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand-600">
        <ArrowLeft size={15} /> Back to students
      </Link>
      <PageHeader title="Register student" subtitle="Enter the student's details, placement and parents or guardians." />

      <form onSubmit={submit} noValidate className="space-y-6">
        {/* 1. Student details */}
        <Card title="1. Student details">
          <div className="mb-4 flex items-start gap-3 rounded border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">
            <Info size={17} className="mt-0.5 shrink-0" />
            The admission number is generated automatically when you register the student.
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name" required error={errors.firstName}>
              <input className={inputCls} value={s.firstName} onChange={(e) => update({ firstName: e.target.value })} />
            </Field>
            <Field label="Last name" required error={errors.lastName}>
              <input className={inputCls} value={s.lastName} onChange={(e) => update({ lastName: e.target.value })} />
            </Field>
            <Field label="Age" required error={errors.age}>
              <input type="number" className={inputCls} value={s.age} onChange={(e) => update({ age: e.target.value })} />
            </Field>
            <Field label="Email (student login)" required error={errors.email}>
              <input type="email" className={inputCls} value={s.email} onChange={(e) => update({ email: e.target.value })} />
            </Field>
            <Field label="Temporary password" required full error={errors.password}>
              <input type="password" className={inputCls} value={s.password} onChange={(e) => update({ password: e.target.value })} />
            </Field>
          </div>
        </Card>

        {/* 2. Placement */}
        <Card title="2. Class, stream and dorm">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Class" required error={errors.classId}>
              <select className={inputCls} value={s.classId}
                      onChange={(e) => update({ classId: e.target.value, streamId: '' })}>
                <option value="">Select class…</option>
                {classOptions.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Stream" required error={errors.streamId}>
              <select className={inputCls} value={s.streamId} disabled={!s.classId}
                      onChange={(e) => update({ streamId: e.target.value })}>
                <option value="">{s.classId ? 'Select stream…' : 'Select a class first'}</option>
                {streams.map((x) => <option key={x.id} value={x.id}>{cls?.name} {x.name}</option>)}
              </select>
            </Field>
            <Field label="Class teacher (from the stream)">
              <input className={inputCls} disabled
                     value={stream ? (stream.teacher ?? 'Not assigned yet') : ''} placeholder="Shown after you pick a stream" />
            </Field>
            <Field label="Dorm" required error={errors.dormId}>
              <select className={inputCls} value={s.dormId} onChange={(e) => update({ dormId: e.target.value })}>
                <option value="">Select dorm…</option>
                {dorms.map((d) => (
                  <option key={d.id} value={d.id} disabled={d.free <= 0}>
                    {d.name} ({d.free > 0 ? `${d.free} beds free` : 'full'})
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Card>

        {/* 3. Parents / guardians */}
        <Card title="3. Parents / guardians">
          <div className="space-y-5">
            {guardians.map((g, i) => {
              const p = `g${i}.`
              return (
                <div key={i} className="rounded border border-slate-200 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-brand-700">
                      {i === 0 ? 'Parent / guardian (required)' : 'Second parent / guardian'}
                    </p>
                    {i > 0 && (
                      <button type="button" onClick={() => setGuardians((gs) => gs.filter((_, idx) => idx !== i))}
                              className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-red-600">
                        <Trash2 size={15} /> Remove
                      </button>
                    )}
                  </div>

                  <div className="mb-4 flex flex-wrap gap-5 text-sm">
                    {([['new', 'New parent / guardian'], ['existing', 'Already registered (e.g. a brother’s parent)']] as const).map(([val, label]) => (
                      <label key={val} className="flex cursor-pointer items-center gap-2 text-slate-700">
                        <input type="radio" name={`mode-${i}`} checked={g.mode === val}
                               onChange={() => patchGuardian(i, { mode: val })} className="accent-brand-600" />
                        {label}
                      </label>
                    ))}
                  </div>

                  {g.mode === 'existing' ? (
                    <Field label="Select parent / guardian" required error={errors[p + 'existingId']}>
                      <select className={inputCls} value={g.existingId} onChange={(e) => patchGuardian(i, { existingId: e.target.value })}>
                        <option value="">Select…</option>
                        {parentsData.map((x) => (
                          <option key={x.id} value={x.id}>{x.firstName} {x.lastName} ({x.relationshipWithStudent}, {x.phoneNumber})</option>
                        ))}
                      </select>
                    </Field>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="First name" required error={errors[p + 'firstName']}>
                        <input className={inputCls} value={g.firstName} onChange={(e) => patchGuardian(i, { firstName: e.target.value })} />
                      </Field>
                      <Field label="Last name" required error={errors[p + 'lastName']}>
                        <input className={inputCls} value={g.lastName} onChange={(e) => patchGuardian(i, { lastName: e.target.value })} />
                      </Field>
                      <Field label="Relationship to student" required error={errors[p + 'relationshipWithStudent']}>
                        <select className={inputCls} value={g.relationshipWithStudent}
                                onChange={(e) => patchGuardian(i, { relationshipWithStudent: e.target.value })}>
                          <option value="">Select…</option>
                          {['Mother', 'Father', 'Guardian', 'Other'].map((r) => <option key={r}>{r}</option>)}
                        </select>
                      </Field>
                      <Field label="Phone number" required error={errors[p + 'phoneNumber']}>
                        <input className={inputCls} value={g.phoneNumber} onChange={(e) => patchGuardian(i, { phoneNumber: e.target.value })} />
                      </Field>
                      <Field label="Email (parent login)" required error={errors[p + 'email']}>
                        <input type="email" className={inputCls} value={g.email} onChange={(e) => patchGuardian(i, { email: e.target.value })} />
                      </Field>
                      <Field label="Temporary password" required error={errors[p + 'password']}>
                        <input type="password" className={inputCls} value={g.password} onChange={(e) => patchGuardian(i, { password: e.target.value })} />
                      </Field>
                      <Field label="Address" full>
                        <input className={inputCls} value={g.address} onChange={(e) => patchGuardian(i, { address: e.target.value })} />
                      </Field>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {guardians.length < 2 && (
            <button type="button" onClick={() => setGuardians((gs) => [...gs, emptyGuardian()])}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:underline">
              <Plus size={16} /> Add a second parent / guardian
            </button>
          )}
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/admin/students" className="rounded border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Cancel
          </Link>
          <button type="submit" className="rounded bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700">
            Register student
          </button>
        </div>
      </form>
    </>
  )
}