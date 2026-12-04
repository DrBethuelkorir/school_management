import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Building2,
  CalendarDays, ClipboardList, Wallet, Bell, UserRound, Home,
  ArrowRightLeft,
  Layers,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Role } from '../types'

export interface NavItem { label: string; to: string; icon: LucideIcon }

export const ROLES: Role[] = ['admin', 'teacher', 'student', 'parent', 'staff']

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Administrator',
  teacher: 'Teacher',
  student: 'Student',
  parent: 'Parent',
  staff: 'Staff',
}

export const NAV_ITEMS: Record<Role, NavItem[]> = {
  admin: [
    { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
    { label: 'Students', to: '/admin/students', icon: GraduationCap },
    { label: 'Teachers', to: '/admin/teachers', icon: Users },
    { label: 'Staff', to: '/admin/staff', icon: UserRound },
    { label: 'Classes', to: '/admin/classes', icon: BookOpen },
    { label: 'Departments', to: '/admin/departments', icon: Building2 },
    { label: 'Dorms', to: '/admin/dorms', icon: Home },
    { label: 'Assignments', to: '/admin/assignments', icon: ArrowRightLeft },
    { label: 'Streams', to: '/admin/streams', icon: Layers },
  ],
  teacher: [
    { label: 'Dashboard', to: '/teacher', icon: LayoutDashboard },
    { label: 'My Classes', to: '/teacher/classes', icon: BookOpen },
    { label: 'Timetable', to: '/teacher/timetable', icon: CalendarDays },
  ],
  student: [
    { label: 'Dashboard', to: '/student', icon: LayoutDashboard },
    { label: 'Subjects', to: '/student/subjects', icon: BookOpen },
    { label: 'Results', to: '/student/results', icon: ClipboardList },
  ],
  parent: [
    { label: 'Dashboard', to: '/parent', icon: LayoutDashboard },
    { label: 'My Children', to: '/parent/children', icon: GraduationCap },
    { label: 'Fees', to: '/parent/fees', icon: Wallet },
  ],
  staff: [
    { label: 'Dashboard', to: '/staff', icon: LayoutDashboard },
    { label: 'Notices', to: '/staff/notices', icon: Bell },
  ],
}
export const SCHOOL = 'Soliat Boys High School'
