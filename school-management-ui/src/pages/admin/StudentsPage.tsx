import ResourcePage from '../../components/ui/ResourcePage'
import { studentsData } from '../../data/adminLists'

export default function StudentsPage() {
  return (
    <ResourcePage
      title="Students"
      subtitle="Register students and manage their records. Use Assignments to move a student later."
      singular="student"
      addHref="/admin/students/new"
      data={studentsData}
      searchKeys={['adm', 'firstName', 'lastName', 'email', 'stream', 'dorm', 'guardian']}
      columns={[
        { header: 'Adm No.', key: 'adm' },
        { header: 'Name', render: (r) => <span className="font-medium text-ink">{r.firstName} {r.lastName}</span> },
        { header: 'Class', key: 'stream' },
        { header: 'Dorm', key: 'dorm' },
        {
          header: 'Guardian',
          render: (r) => (
            <div className="leading-tight">
              <p>{r.guardian}</p>
              <p className="text-xs text-muted">{r.guardianPhone}</p>
            </div>
          ),
        },
      ]}
      // Edit form only: the admission number can't be edited
      fields={[
        { name: 'firstName', label: 'First name', required: true },
        { name: 'lastName', label: 'Last name', required: true },
        { name: 'age', label: 'Age', type: 'number', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true, lockOnEdit: true },
        { name: 'password', label: 'Password', type: 'password', required: true, full: true },
      ]}
    />
  )
}