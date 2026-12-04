import { studentsData, teachersData, staffData, dormsData, departmentsData } from './adminLists'

export interface Person { id: number; name: string; detail: string }
export interface Target { id: number; name: string; capacity?: number }

const fullName = (r: object) => {
  const person = r as { firstName?: unknown; lastName?: unknown }
  return `${person.firstName} ${person.lastName}`
}

export const studentPeople: Person[] = studentsData.map((s) => ({
  id: s.id, name: fullName(s), detail: `Adm ${s.adm}`,
}))
export const teacherPeople: Person[] = teachersData.map((t) => ({
  id: t.id, name: fullName(t), detail: String(t.teacherId),
}))
export const staffPeople: Person[] = staffData.map((s) => ({
  id: s.id, name: fullName(s), detail: String(s.position),
}))

export const subjectPeople: Person[] = [
  { id: 1, name: 'Mathematics', detail: 'MAT' },
  { id: 2, name: 'English', detail: 'ENG' },
  { id: 3, name: 'Kiswahili', detail: 'KIS' },
  { id: 4, name: 'Physics', detail: 'PHY' },
  { id: 5, name: 'Chemistry', detail: 'CHE' },
  { id: 6, name: 'Biology', detail: 'BIO' },
  { id: 7, name: 'Geography', detail: 'GEO' },
  { id: 8, name: 'History', detail: 'HIS' },
]

export const dormTargets: Target[] = dormsData.map((d) => ({
  id: d.id, name: String(d.name), capacity: Number(d.capacity),
}))
export const streamTargets: Target[] = [
  { id: 1, name: 'Form 1 East' }, { id: 2, name: 'Form 1 West' },
  { id: 3, name: 'Form 2 East' }, { id: 4, name: 'Form 2 West' },
]
export const departmentTargets: Target[] = departmentsData.map((d) => ({
  id: d.id, name: String(d.departmentName),
}))

// targetId -> ids of people already assigned
export const initialDorm: Record<number, number[]> = { 1: [1, 2, 3], 2: [4, 5], 3: [6], 4: [] }
export const initialStream: Record<number, number[]> = { 1: [1, 3, 8], 2: [], 3: [6], 4: [2] }
export const initialTeacherDept: Record<number, number[]> = { 1: [4, 5], 2: [2], 3: [1], 4: [3], 5: [] }
export const initialSubjectDept: Record<number, number[]> = { 1: [4, 5, 6], 2: [2, 3], 3: [1], 4: [7, 8], 5: [] }
export const initialStaffDept: Record<number, number[]> = { 1: [2], 2: [], 3: [], 4: [4], 5: [1, 3] }