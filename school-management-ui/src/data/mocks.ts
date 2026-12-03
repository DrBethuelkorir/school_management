export const adminStats = {
  students: 1248,
  teachers: 82,
  staff: 46,
  classes: 24,
}

export const studentsPerClass = [
  { name: 'Form 1', total: 340 },
  { name: 'Form 2', total: 318 },
  { name: 'Form 3', total: 296 },
  { name: 'Form 4', total: 294 },
]

export const recentStudents = [
  { id: 1, adm: '4521', firstName: 'Brian', lastName: 'Otieno', stream: 'Form 1 East', age: 14, status: 'Active' },
  { id: 2, adm: '4522', firstName: 'Kevin', lastName: 'Mutua', stream: 'Form 2 West', age: 15, status: 'Active' },
  { id: 3, adm: '4523', firstName: 'Dennis', lastName: 'Kiptoo', stream: 'Form 1 North', age: 14, status: 'Active' },
  { id: 4, adm: '4524', firstName: 'Samuel', lastName: 'Wafula', stream: 'Form 3 East', age: 16, status: 'Pending' },
  { id: 5, adm: '4525', firstName: 'Peter', lastName: 'Njoroge', stream: 'Form 4 West', age: 17, status: 'Active' },
]

export const dorms = [
  { name: 'Mandela House', occupied: 118, capacity: 130 },
  { name: 'Kenyatta House', occupied: 124, capacity: 130 },
  { name: 'Mboya House', occupied: 96, capacity: 120 },
  { name: 'Odinga House', occupied: 110, capacity: 120 },
]

export const notices = [
  { id: 1, title: 'Term 3 closing date confirmed', date: '28 Nov 2026' },
  { id: 2, title: 'Form 4 mock exams timetable released', date: '25 Nov 2026' },
  { id: 3, title: 'Parents’ meeting this Saturday', date: '20 Nov 2026' },
]
/* ---------- Teacher ---------- */
export const teacherStats = { classes: 5, subjects: 2, students: 187, lessonsToday: 4 }

export const todaySchedule = [
  { id: 1, time: '8:00 – 8:40', subject: 'Mathematics', class: 'Form 2 West' },
  { id: 2, time: '9:20 – 10:00', subject: 'Mathematics', class: 'Form 1 East' },
  { id: 3, time: '11:00 – 11:40', subject: 'Physics', class: 'Form 3 East' },
  { id: 4, time: '2:00 – 2:40', subject: 'Physics', class: 'Form 4 North' },
]

export const teacherClasses = [
  { id: 1, name: 'Form 1 East', subject: 'Mathematics', students: 42 },
  { id: 2, name: 'Form 2 West', subject: 'Mathematics', students: 40 },
  { id: 3, name: 'Form 3 East', subject: 'Physics', students: 38 },
  { id: 4, name: 'Form 4 North', subject: 'Physics', students: 36 },
  { id: 5, name: 'Form 4 West', subject: 'Physics', students: 31 },
]

/* ---------- Student ---------- */
export const studentProfile = {
  adm: '4521',
  class: 'Form 2',
  stream: 'West',
  dorm: 'Mandela House',
  classTeacher: 'Mr. J. Kamau',
}

export const studentSubjects = [
  { id: 1, name: 'Mathematics', teacher: 'Mr. P. Mwangi' },
  { id: 2, name: 'English', teacher: 'Ms. A. Wanjiru' },
  { id: 3, name: 'Kiswahili', teacher: 'Mr. S. Omondi' },
  { id: 4, name: 'Physics', teacher: 'Mr. D. Kiprop' },
  { id: 5, name: 'Chemistry', teacher: 'Ms. R. Achieng' },
  { id: 6, name: 'Geography', teacher: 'Mr. T. Barasa' },
]

export const studentResults = [
  { id: 1, subject: 'Mathematics', score: 78, grade: 'B+' },
  { id: 2, subject: 'English', score: 71, grade: 'B' },
  { id: 3, subject: 'Kiswahili', score: 66, grade: 'B-' },
  { id: 4, subject: 'Physics', score: 82, grade: 'A-' },
  { id: 5, subject: 'Chemistry', score: 74, grade: 'B+' },
  { id: 6, subject: 'Geography', score: 69, grade: 'B-' },
]

/* ---------- Parent ---------- */
export const children = [
  { id: 1, name: 'Kevin Mutua', adm: '4522', class: 'Form 2 West', dorm: 'Kenyatta House', average: 72 },
  { id: 2, name: 'Brian Mutua', adm: '4101', class: 'Form 4 East', dorm: 'Mboya House', average: 65 },
]

export const feeSummary = [
  { id: 1, child: 'Kevin Mutua', total: 54000, paid: 42000 },
  { id: 2, child: 'Brian Mutua', total: 54000, paid: 54000 },
]

/* ---------- Staff ---------- */
export const staffProfile = {
  staffId: 'ST-018',
  position: 'Laboratory Technician',
  department: 'Sciences',
}

export const departmentColleagues = [
  { id: 1, name: 'Ms. R. Achieng', role: 'Head of Department' },
  { id: 2, name: 'Mr. D. Kiprop', role: 'Physics Teacher' },
  { id: 3, name: 'Mr. L. Oduor', role: 'Biology Teacher' },
  { id: 4, name: 'Mrs. F. Nyambura', role: 'Chemistry Teacher' },
]

export const staffTasks = [
  { id: 1, title: 'Prepare Form 3 chemistry practical kits', due: 'Mon, 7 Dec', status: 'Pending' },
  { id: 2, title: 'Inventory check: physics lab', due: 'Wed, 9 Dec', status: 'Pending' },
  { id: 3, title: 'Submit end-of-term equipment report', due: 'Fri, 11 Dec', status: 'Done' },
]