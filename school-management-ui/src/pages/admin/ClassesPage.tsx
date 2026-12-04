import ResourcePage from '../../components/ui/ResourcePage'
import { classesData } from '../../data/adminLists'

export default function ClassesPage() {
  return (
    <ResourcePage
      title="Classes"
      subtitle="Manage classes (forms) and their student totals."
      singular="class"
      data={classesData}
      searchKeys={['name']}
      columns={[
        { header: 'Class', render: (r) => <span className="font-medium text-ink">{r.name}</span> },
        { header: 'Total students', key: 'totalNumberOfStudents' },
      ]}
      fields={[
        { name: 'name', label: 'Class name', required: true, placeholder: 'e.g. Form 1', full: true },
        { name: 'totalNumberOfStudents', label: 'Total number of students', type: 'number', required: true, full: true },
      ]}
    />
  )
}