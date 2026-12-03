export type Role = 'admin' | 'teacher' | 'student' | 'parent' | 'staff'

export interface AuthUser {
  name: string
  email: string
  role: Role
}