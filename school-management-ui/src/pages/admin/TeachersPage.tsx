import ResourcePage from '../../components/ui/ResourcePage'
import { teachersData } from '../../data/adminLists'

export default function TeachersPage() {
  return (
    <ResourcePage
      title="Teachers"
      subtitle="Manage teaching staff accounts."
      singular="teacher"
      data={teachersData}
      searchKeys={['teacherId', 'firstName', 'lastName', 'email']}
      columns={[
        { header: 'Teacher ID', key: 'teacherId' },
        { header: 'Name', render: (r) => <span className="font-medium text-ink">{r.firstName} {r.lastName}</span> },
        { header: 'Email', key: 'email' },
        { header: 'Phone', key: 'phone' },
      ]}
      fields={[
        { name: 'firstName', label: 'First name', required: true },
        { name: 'lastName', label: 'Last name', required: true },
        { name: 'teacherId', label: 'Teacher ID (TSC)', required: true },
        { name: 'phone', label: 'Phone', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true, lockOnEdit: true, full: true },
        { name: 'password', label: 'Password', type: 'password', required: true, full: true },
      ]}
    />
  )
}