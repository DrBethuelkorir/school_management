import type { ReactElement } from 'react'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import DashboardLayout from '../components/layout/DashboardLayout'
import LandingPage from '../pages/landing/LandingPage'
import LoginPage from '../pages/auth/LoginPage'
import AdminDashboard from '../pages/dashboards/AdminDashboard'
import NotFound from '../pages/NotFound'
import { ROLES } from '../utils/constants'
import type { Role } from '../types'
import TeacherDashboard from '../pages/dashboards/TeacherDashboard'
import StudentDashboard from '../pages/dashboards/StudentDashboard'
import ParentDashboard from '../pages/dashboards/ParentDashboard'
import StaffDashboard from '../pages/dashboards/StaffDashboard'

const Stub = ({ title }: { title: string }) => (
  <h1 className="text-xl font-semibold text-brand-700">{title}</h1>
)

const dashboards: Record<Role, ReactElement> = {
  admin: <AdminDashboard />,
  teacher: <TeacherDashboard />,
  student: <StudentDashboard />,
  parent: <ParentDashboard />,
  staff: <StaffDashboard />,
}

export default function AppRoutes() {
  return (
    <Routes>
      
      <Route path="/" element={<LandingPage />} />
      <Route path="/login/:role" element={<LoginPage />} />

      {ROLES.map((role) => (
        <Route key={role} element={<ProtectedRoute role={role} />}>
          <Route path={`/${role}`} element={<DashboardLayout role={role} />}>
            <Route index element={dashboards[role] ?? <Stub title={`${role} dashboard`} />} />
            <Route path="*" element={<Stub title="Coming soon" />} />
          </Route>
        </Route>
      ))}

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}