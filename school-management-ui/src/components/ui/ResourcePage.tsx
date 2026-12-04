import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import Modal from './Modal'
import PageHeader from './PageHeader'
import Card from './Card'
import { useToast } from '../../context/ToastContext'

export type Row = { id: number; [key: string]: string | number }

export interface Field {
  name: string
  label: string
  type?: 'text' | 'email' | 'number' | 'password' | 'select' | 'textarea'
  options?: string[]
  required?: boolean
  placeholder?: string
  lockOnEdit?: boolean   // e.g. email can't be changed after registration
  full?: boolean         // span both form columns
}

export interface Column {
  header: string
  key?: string
  render?: (row: Row) => ReactNode
}

interface Props {
  title: string
  subtitle: string
  singular: string         // "student", "teacher"...
  data: Row[]
  columns: Column[]
  fields: Field[]
  searchKeys: string[]
  addHref?: string         // if set, "Add" navigates to this page instead of opening the modal
}

const PAGE_SIZE = 8
const inputCls =
  'w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 ' +
  'focus:border-brand-600 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-100 disabled:text-slate-500'

const addBtnCls =
  'inline-flex items-center gap-2 rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700'

export default function ResourcePage({ title, subtitle, singular, data, columns, fields, searchKeys, addHref }: Props) {
  const [rows, setRows] = useState<Row[]>(data)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Row | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [deleting, setDeleting] = useState<Row | null>(null)

  const { toast } = useToast()
  const label = singular.charAt(0).toUpperCase() + singular.slice(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)))
  }, [rows, query, searchKeys])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const openCreate = () => {
    setEditing(null)
    setForm(Object.fromEntries(fields.map((f) => [f.name, ''])))
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (row: Row) => {
    setEditing(row)
    setForm(Object.fromEntries(fields.map((f) => [f.name, f.type === 'password' ? '' : String(row[f.name] ?? '')])))
    setErrors({})
    setFormOpen(true)
  }

  const save = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}

    fields.forEach((f) => {
      const v = (form[f.name] ?? '').trim()
      const needed = f.required && !(f.type === 'password' && editing) // password optional when editing
      if (needed && !v) errs[f.name] = `${f.label} is required`
      else if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) errs[f.name] = 'Enter a valid email address'
      else if (f.type === 'password' && v && v.length < 6) errs[f.name] = 'Use at least 6 characters'
    })
    setErrors(errs)
    if (Object.keys(errs).length) return

    const values: Record<string, string | number> = {}
    fields.forEach((f) => {
      if (f.type === 'password') return // never keep passwords in the table data
      const v = (form[f.name] ?? '').trim()
      values[f.name] = f.type === 'number' ? Number(v) : v
    })

    if (editing) {
      // TODO: call your UPDATE api here, then update state with the response
      setRows(rows.map((r) => (r.id === editing.id ? { ...r, ...values } : r)))
      toast(`${label} updated successfully`)
    } else {
      // TODO: call your CREATE api here, then add the saved record from the response
      const id = Math.max(0, ...rows.map((r) => r.id)) + 1
      setRows([{ id, ...values }, ...rows])
      toast(`${label} added successfully`)
    }
    setFormOpen(false)
  }

  const confirmDelete = () => {
    if (!deleting) return
    // TODO: call your DELETE api here
    setRows(rows.filter((r) => r.id !== deleting.id))
    setDeleting(null)
    toast(`${label} deleted`)
  }

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        action={
          addHref ? (
            <Link to={addHref} className={addBtnCls}>
              <Plus size={16} /> Add {singular}
            </Link>
          ) : (
            <button onClick={openCreate} className={addBtnCls}>
              <Plus size={16} /> Add {singular}
            </button>
          )
        }
      />

      <Card noPadding>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1) }}
              placeholder={`Search ${singular}s…`}
              className={`${inputCls} pl-9`}
            />
          </div>
          <p className="text-sm text-muted">{filtered.length} {singular}{filtered.length === 1 ? '' : 's'}</p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                {columns.map((c) => <th key={c.header} className="px-5 py-3 font-medium">{c.header}</th>)}
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  {columns.map((c) => (
                    <td key={c.header} className="px-5 py-3 text-slate-700">
                      {c.render ? c.render(row) : row[c.key ?? '']}
                    </td>
                  ))}
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(row)} aria-label="Edit"
                              className="rounded p-1.5 text-slate-500 hover:bg-brand-50 hover:text-brand-600">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => setDeleting(row)} aria-label="Delete"
                              className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 1} className="px-5 py-12 text-center text-muted">
                    No {singular}s found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-sm">
            <span className="text-muted">Page {current} of {pages}</span>
            <div className="flex gap-2">
              <button disabled={current === 1} onClick={() => setPage(current - 1)}
                      className="rounded border border-slate-300 p-1.5 hover:bg-slate-50 disabled:opacity-40">
                <ChevronLeft size={16} />
              </button>
              <button disabled={current === pages} onClick={() => setPage(current + 1)}
                      className="rounded border border-slate-300 p-1.5 hover:bg-slate-50 disabled:opacity-40">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Add / edit modal */}
      <Modal open={formOpen} title={`${editing ? 'Edit' : 'Add'} ${singular}`} onClose={() => setFormOpen(false)}>
        <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.name} className={f.full || f.type === 'textarea' ? 'sm:col-span-2' : ''}>
              <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium text-slate-700">
                {f.label}{f.required && !(f.type === 'password' && editing) && <span className="text-red-500"> *</span>}
              </label>

              {f.type === 'select' ? (
                <select id={f.name} value={form[f.name] ?? ''} className={inputCls}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                  <option value="">Select…</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea id={f.name} rows={3} value={form[f.name] ?? ''} placeholder={f.placeholder} className={inputCls}
                          onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
              ) : (
                <input id={f.name} type={f.type ?? 'text'} value={form[f.name] ?? ''}
                       placeholder={f.type === 'password' && editing ? 'Leave blank to keep current' : f.placeholder}
                       disabled={!!editing && f.lockOnEdit} className={inputCls}
                       onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
              )}

              {errors[f.name] && <p className="mt-1 text-xs text-red-600">{errors[f.name]}</p>}
            </div>
          ))}

          <div className="mt-2 flex justify-end gap-3 sm:col-span-2">
            <button type="button" onClick={() => setFormOpen(false)}
                    className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit"
                    className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
              {editing ? 'Save changes' : `Add ${singular}`}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation */}
      <Modal open={!!deleting} title={`Delete ${singular}`} onClose={() => setDeleting(null)}>
        <p className="text-sm leading-relaxed text-slate-600">
          Are you sure you want to delete this {singular}? This action cannot be undone.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <button onClick={() => setDeleting(null)}
                  className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button onClick={confirmDelete}
                  className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
            Delete
          </button>
        </div>
      </Modal>
    </>
  )
}