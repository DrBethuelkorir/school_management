import ResourcePage from '../../components/ui/ResourcePage'
import { staffData, departmentNames } from '../../data/adminLists'

export default function StaffPage() {
  return (
    <ResourcePage
      title="Support Staff"
      subtitle="Manage non-teaching staff accounts."
      singular="staff member"
      data={staffData}
      searchKeys={['staffId', 'firstName', 'lastName', 'position', 'department']}
      columns={[
        { header: 'Staff ID', key: 'staffId' },
        { header: 'Name', render: (r) => <span className="font-medium text-ink">{r.firstName} {r.lastName}</span> },
        { header: 'Position', key: 'position' },
        { header: 'Department', key: 'department' },
      ]}
      fields={[
        { name: 'firstName', label: 'First name', required: true },
        { name: 'lastName', label: 'Last name', required: true },
        { name: 'staffId', label: 'Staff ID', required: true },
        { name: 'position', label: 'Position', required: true },
        { name: 'department', label: 'Department', type: 'select', options: departmentNames, full: true },
        { name: 'email', label: 'Email', type: 'email', required: true, lockOnEdit: true, full: true },
        { name: 'password', label: 'Password', type: 'password', required: true, full: true },
      ]}
    />
  )
}