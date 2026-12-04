import ResourcePage from '../../components/ui/ResourcePage'
import Badge from '../../components/ui/Badge'
import { dormsData } from '../../data/adminLists'

export default function DormsPage() {
  return (
    <ResourcePage
      title="Dorms"
      subtitle="Manage dormitories and their occupancy."
      singular="dorm"
      data={dormsData}
      searchKeys={['name']}
      columns={[
        { header: 'Dorm', render: (r) => <span className="font-medium text-ink">{r.name}</span> },
        { header: 'Capacity', key: 'capacity' },
        { header: 'Occupied', key: 'occupied' },
        {
          header: 'Status',
          render: (r) => {
            const pct = Math.round((Number(r.occupied) / Number(r.capacity)) * 100)
            return <Badge tone={pct >= 95 ? 'red' : pct >= 80 ? 'amber' : 'green'}>{`${pct}% full`}</Badge>
          },
        },
      ]}
      fields={[
        { name: 'name', label: 'Dorm name', required: true, full: true },
        { name: 'capacity', label: 'Capacity', type: 'number', required: true },
        { name: 'occupied', label: 'Currently occupied', type: 'number', required: true },
      ]}
    />
  )
}