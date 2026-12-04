import { useState, type FormEvent } from 'react'
import { CircleAlert, Pencil, Plus, Trash2, X } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import Badge from '../../components/ui/Badge'
import { classOptions, streamOptions, type StreamOption } from '../../data/registration'
import { studentsData, teachersData } from '../../data/adminLists'

const inputCls =
  'w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 ' +
  'focus:border-brand-600 focus:ring-2 focus:ring-brand-100'

const teacherNames = teachersData.map((t) => `${t.firstName} ${t.lastName}`)
const className = (id: number) => classOptions.find((c) => c.id === id)?.name ?? ''
const fullName = (s: StreamOption) => `${className(s.classId)} ${s.name}`
// Mock only: your API should return the real student count per stream
const studentCount = (s: StreamOption) => studentsData.filter((st) => st.stream === fullName(s)).length

export default function StreamsPage() {
  const [streams, setStreams] = useState<StreamOption[]>([...streamOptions])
  const [classFilter, setClassFilter] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<StreamOption | null>(null)
  const [form, setForm] = useState({ classId: '', name: '', teacher: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [deleting, setDeleting] = useState<StreamOption | null>(null)
  const [notice, setNotice] = useState('')

  // Mock only: keeps the registration form in sync until your API is connected
  const persist = (next: StreamOption[]) => {
    setStreams(next)
    streamOptions.splice(0, streamOptions.length, ...next)
  }

  const visible = streams
    .filter((s) => !classFilter || String(s.classId) === classFilter)
    .sort((a, b) => a.classId - b.classId || a.name.localeCompare(b.name))

  const openCreate = () => {
    setEditing(null)
    setForm({ classId: classFilter, name: '', teacher: '' })
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (s: StreamOption) => {
    setEditing(s)
    setForm({ classId: String(s.classId), name: s.name, teacher: s.teacher ?? '' })
    setErrors({})
    setFormOpen(true)
  }

  const save = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    const name = form.name.trim()

    if (!form.classId) errs.classId = 'Select the class this stream belongs to'
    if (!name) errs.name = 'Stream name is required'
    else if (
      streams.some(
        (s) => String(s.classId) === form.classId && s.name.toLowerCase() === name.toLowerCase() && s.id !== editing?.id,
      )
    ) {
      errs.name = `${className(Number(form.classId))} already has a stream named "${name}"`
    }
    setErrors(errs)
    if (Object.keys(errs).length) return

    const values = { classId: Number(form.classId), name, teacher: form.teacher || null }

    if (editing) {
      // TODO: call your UPDATE stream api here
      persist(streams.map((s) => (s.id === editing.id ? { ...s, ...values } : s)))
    } else {
      // TODO: call your CREATE stream api here, then add the saved stream from the response
      const id = Math.max(0, ...streams.map((s) => s.id)) + 1
      persist([...streams, { id, ...values }])
    }
    setFormOpen(false)
  }

  const requestDelete = (s: StreamOption) => {
    if (studentCount(s) > 0) {
      setNotice(`Cannot delete ${fullName(s)} while it has students. Move or remove the students first.`)
      return
    }
    setNotice('')
    setDeleting(s)
  }

  const confirmDelete = () => {
    if (!deleting) return
    // TODO: call your DELETE stream api here
    persist(streams.filter((s) => s.id !== deleting.id))
    setDeleting(null)
  }

  return (
    <>
      <PageHeader
        title="Streams"
        subtitle="Create streams for each class and choose the class teacher."
        action={
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            <Plus size={16} /> Add stream
          </button>
        }
      />

      {notice && (
        <div className="mb-4 flex items-start justify-between gap-3 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="flex items-start gap-2">
            <CircleAlert size={17} className="mt-0.5 shrink-0" /> {notice}
          </span>
          <button onClick={() => setNotice('')} aria-label="Dismiss"><X size={16} /></button>
        </div>
      )}

      <Card noPadding>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className={`${inputCls} sm:w-56`}
          >
            <option value="">All classes</option>
            {classOptions.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <p className="text-sm text-muted">{visible.length} stream{visible.length === 1 ? '' : 's'}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Stream</th>
                <th className="px-5 py-3 font-medium">Class</th>
                <th className="px-5 py-3 font-medium">Class teacher</th>
                <th className="px-5 py-3 font-medium">Students</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-ink">{fullName(s)}</td>
                  <td className="px-5 py-3 text-slate-600">{className(s.classId)}</td>
                  <td className="px-5 py-3">
                    {s.teacher ? <span className="text-slate-700">{s.teacher}</span> : <Badge tone="amber">Not assigned</Badge>}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{studentCount(s)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(s)} aria-label="Edit"
                              className="rounded p-1.5 text-slate-500 hover:bg-brand-50 hover:text-brand-600">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => requestDelete(s)} aria-label="Delete"
                              className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted">No streams yet for this class.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add / edit */}
      <Modal open={formOpen} title={editing ? 'Edit stream' : 'Add stream'} onClose={() => setFormOpen(false)}>
        <form onSubmit={save} noValidate className="space-y-4">
          <div>
            <label htmlFor="classId" className="mb-1.5 block text-sm font-medium text-slate-700">
              Class <span className="text-red-500">*</span>
            </label>
            <select id="classId" className={inputCls} value={form.classId}
                    onChange={(e) => setForm({ ...form, classId: e.target.value })}>
              <option value="">Select class…</option>
              {classOptions.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.classId && <p className="mt-1 text-xs text-red-600">{errors.classId}</p>}
          </div>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
              Stream name <span className="text-red-500">*</span>
            </label>
            <input id="name" className={inputCls} placeholder="e.g. East" value={form.name}
                   onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            {form.classId && form.name.trim() && (
              <p className="mt-1 text-xs text-muted">
                Will appear as <strong>{className(Number(form.classId))} {form.name.trim()}</strong>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="teacher" className="mb-1.5 block text-sm font-medium text-slate-700">
              Class teacher <span className="text-muted">(optional)</span>
            </label>
            <select id="teacher" className={inputCls} value={form.teacher}
                    onChange={(e) => setForm({ ...form, teacher: e.target.value })}>
              <option value="">Assign later</option>
              {teacherNames.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setFormOpen(false)}
                    className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
              {editing ? 'Save changes' : 'Add stream'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation */}
      <Modal open={!!deleting} title="Delete stream" onClose={() => setDeleting(null)}>
        <p className="text-sm leading-relaxed text-slate-600">
          Are you sure you want to delete <strong>{deleting && fullName(deleting)}</strong>? This action cannot be undone.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <button onClick={() => setDeleting(null)}
                  className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button onClick={confirmDelete} className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
            Delete
          </button>
        </div>
      </Modal>
    </>
  )
}