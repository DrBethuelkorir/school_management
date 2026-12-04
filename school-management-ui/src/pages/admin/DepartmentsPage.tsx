import ResourcePage from '../../components/ui/ResourcePage'
import { departmentsData } from '../../data/adminLists'

export default function DepartmentsPage() {
  return (
    <ResourcePage
      title="Departments"
      subtitle="Organise teachers, subjects and staff by department."
      singular="department"
      data={departmentsData}
      searchKeys={['departmentName', 'description']}
      columns={[
        { header: 'Department', render: (r) => <span className="font-medium text-ink">{r.departmentName}</span> },
        { header: 'Description', key: 'description' },
      ]}
      fields={[
        { name: 'departmentName', label: 'Department name', required: true, full: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
    />
  )
}