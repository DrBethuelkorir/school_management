import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import type { Role } from '../../types'

export default function DashboardLayout({ role }: { role: Role }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen">
      <Sidebar role={role} open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-64">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}