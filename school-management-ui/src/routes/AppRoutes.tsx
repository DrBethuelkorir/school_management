import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import DashboardLayout from '../components/layout/DashboardLayout'
import LandingPage from '../pages/landing/LandingPage'
import LoginPage from '../pages/auth/LoginPage'
import NotFound from '../pages/NotFound'

import AdminDashboard from '../pages/dashboards/AdminDashboard'
import TeacherDashboard from '../pages/dashboards/TeacherDashboard'
import StudentDashboard from '../pages/dashboards/StudentDashboard'
import ParentDashboard from '../pages/dashboards/ParentDashboard'
import StaffDashboard from '../pages/dashboards/StaffDashboard'

import StudentsPage from '../pages/admin/StudentsPage'
import TeachersPage from '../pages/admin/TeachersPage'
import StaffPage from '../pages/admin/StaffPage'
import ClassesPage from '../pages/admin/ClassesPage'
import DepartmentsPage from '../pages/admin/DepartmentsPage'
import DormsPage from '../pages/admin/DormsPage'

import TeacherClassesPage from '../pages/teacher/TeacherClassesPage'
import TimetablePage from '../pages/teacher/TimetablePage'
import SubjectsPage from '../pages/student/SubjectsPage'
import ResultsPage from '../pages/student/ResultsPage'
import ChildrenPage from '../pages/parent/ChildrenPage'
import FeesPage from '../pages/parent/FeesPage'
import NoticesPage from '../pages/staff/NoticesPage'
import AssignmentsPage from '../pages/admin/AssignmentsPage'
import RegisterStudentPage from '../pages/admin/RegisterStudentPage'
import StreamsPage from '../pages/admin/StreamsPage'
import ProfilePage from '../pages/ProfilePage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login/:role" element={<LoginPage />} />

      {/* Admin */}
      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/admin" element={<DashboardLayout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="staff" element={<StaffPage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="departments" element={<DepartmentsPage />} />
          <Route path="dorms" element={<DormsPage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="students/new" element={<RegisterStudentPage />} />
          <Route path="streams" element={<StreamsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* Teacher */}
      <Route element={<ProtectedRoute role="teacher" />}>
        <Route path="/teacher" element={<DashboardLayout role="teacher" />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="classes" element={<TeacherClassesPage />} />
          <Route path="timetable" element={<TimetablePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* Student */}
      <Route element={<ProtectedRoute role="student" />}>
        <Route path="/student" element={<DashboardLayout role="student" />}>
          <Route index element={<StudentDashboard />} />
          <Route path="subjects" element={<SubjectsPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* Parent */}
      <Route element={<ProtectedRoute role="parent" />}>
        <Route path="/parent" element={<DashboardLayout role="parent" />}>
          <Route index element={<ParentDashboard />} />
          <Route path="children" element={<ChildrenPage />} />
          <Route path="fees" element={<FeesPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* Staff */}
      <Route element={<ProtectedRoute role="staff" />}>
        <Route path="/staff" element={<DashboardLayout role="staff" />}>
          <Route index element={<StaffDashboard />} />
          <Route path="notices" element={<NoticesPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}