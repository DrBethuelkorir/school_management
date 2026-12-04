import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import AssignmentPanel from '../../components/ui/AssignmentPanel'
import * as d from '../../data/assignments'

const tabs = [
  { key: 'dorm', label: 'Students → Dorm' },
  { key: 'stream', label: 'Students → Stream' },
  { key: 'teacher', label: 'Teachers → Department' },
  { key: 'subject', label: 'Subjects → Department' },
  { key: 'staff', label: 'Staff → Department' },
]

export default function AssignmentsPage() {
  const [tab, setTab] = useState('dorm')

  return (
    <>
      <PageHeader title="Assignments" subtitle="Place students, teachers, subjects and staff where they belong." />

      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-slate-200">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
              tab === t.key
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* All panels stay mounted (just hidden) so changes survive switching tabs */}
      <div hidden={tab !== 'dorm'}>
        <AssignmentPanel singular="student" targetLabel="dorm" mode="transfer"
          targets={d.dormTargets} people={d.studentPeople} initial={d.initialDorm} />
      </div>
      <div hidden={tab !== 'stream'}>
        <AssignmentPanel singular="student" targetLabel="stream" mode="transfer"
          targets={d.streamTargets} people={d.studentPeople} initial={d.initialStream} />
      </div>
      <div hidden={tab !== 'teacher'}>
        <AssignmentPanel singular="teacher" targetLabel="department" mode="strict"
          targets={d.departmentTargets} people={d.teacherPeople} initial={d.initialTeacherDept} />
      </div>
      <div hidden={tab !== 'subject'}>
        <AssignmentPanel singular="subject" targetLabel="department" mode="strict"
          targets={d.departmentTargets} people={d.subjectPeople} initial={d.initialSubjectDept} />
      </div>
      <div hidden={tab !== 'staff'}>
        <AssignmentPanel singular="staff member" targetLabel="department" mode="strict"
          targets={d.departmentTargets} people={d.staffPeople} initial={d.initialStaffDept} />
      </div>
    </>
  )
}