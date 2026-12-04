/* ---------- Grading helper ---------- */
export function gradeFor(score: number): string {
  if (score >= 80) return 'A'
  if (score >= 75) return 'A-'
  if (score >= 70) return 'B+'
  if (score >= 65) return 'B'
  if (score >= 60) return 'B-'
  if (score >= 55) return 'C+'
  if (score >= 50) return 'C'
  return 'D'
}

export function toneFor(score: number): 'green' | 'blue' | 'amber' {
  return score >= 75 ? 'green' : score >= 60 ? 'blue' : 'amber'
}

/* ---------- Teacher timetable ---------- */
export const timetableDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export const timetablePeriods = [
  '8:00 – 8:40', '8:40 – 9:20', '9:20 – 10:00',
  '10:30 – 11:10', '11:10 – 11:50', '2:00 – 2:40',
]

export interface Lesson { day: string; period: number; subject: string; class: string }

export const weeklyTimetable: Lesson[] = [
  { day: 'Monday', period: 0, subject: 'Mathematics', class: 'Form 2 West' },
  { day: 'Monday', period: 2, subject: 'Mathematics', class: 'Form 1 East' },
  { day: 'Monday', period: 4, subject: 'Physics', class: 'Form 3 East' },
  { day: 'Tuesday', period: 1, subject: 'Physics', class: 'Form 4 North' },
  { day: 'Tuesday', period: 3, subject: 'Mathematics', class: 'Form 1 East' },
  { day: 'Wednesday', period: 0, subject: 'Mathematics', class: 'Form 2 West' },
  { day: 'Wednesday', period: 5, subject: 'Physics', class: 'Form 4 West' },
  { day: 'Thursday', period: 2, subject: 'Physics', class: 'Form 3 East' },
  { day: 'Thursday', period: 4, subject: 'Mathematics', class: 'Form 2 West' },
  { day: 'Friday', period: 1, subject: 'Physics', class: 'Form 4 North' },
  { day: 'Friday', period: 3, subject: 'Mathematics', class: 'Form 1 East' },
]

/* ---------- Student results by term ---------- */
export const resultsByTerm: Record<string, { subject: string; score: number }[]> = {
  'Term 1': [
    { subject: 'Mathematics', score: 70 }, { subject: 'English', score: 68 },
    { subject: 'Kiswahili', score: 62 }, { subject: 'Physics', score: 74 },
    { subject: 'Chemistry', score: 69 }, { subject: 'Geography', score: 64 },
  ],
  'Term 2': [
    { subject: 'Mathematics', score: 75 }, { subject: 'English', score: 70 },
    { subject: 'Kiswahili', score: 64 }, { subject: 'Physics', score: 79 },
    { subject: 'Chemistry', score: 72 }, { subject: 'Geography', score: 67 },
  ],
  'Term 3': [
    { subject: 'Mathematics', score: 78 }, { subject: 'English', score: 71 },
    { subject: 'Kiswahili', score: 66 }, { subject: 'Physics', score: 82 },
    { subject: 'Chemistry', score: 74 }, { subject: 'Geography', score: 69 },
  ],
}

/* ---------- Parent: children results ---------- */
export const childResults: Record<number, { subject: string; score: number }[]> = {
  1: [
    { subject: 'Mathematics', score: 74 }, { subject: 'English', score: 70 },
    { subject: 'Kiswahili', score: 68 }, { subject: 'Physics', score: 76 },
    { subject: 'Chemistry', score: 72 }, { subject: 'Geography', score: 71 },
  ],
  2: [
    { subject: 'Mathematics', score: 62 }, { subject: 'English', score: 66 },
    { subject: 'Kiswahili', score: 64 }, { subject: 'Physics', score: 60 },
    { subject: 'Chemistry', score: 68 }, { subject: 'Biology', score: 70 },
  ],
}

/* ---------- Parent: fee statements ---------- */
export interface FeeStatement {
  childId: number
  child: string
  items: { item: string; amount: number }[]
  payments: { id: number; date: string; ref: string; method: string; amount: number }[]
}

export const feeStatements: FeeStatement[] = [
  {
    childId: 1,
    child: 'Kevin Mutua',
    items: [
      { item: 'Tuition', amount: 38000 }, { item: 'Boarding', amount: 12000 },
      { item: 'Activities', amount: 2000 }, { item: 'Medical', amount: 2000 },
    ],
    payments: [
      { id: 1, date: '12 Jan 2026', ref: 'QWE123ABC', method: 'M-Pesa', amount: 25000 },
      { id: 2, date: '04 May 2026', ref: 'RTY456DEF', method: 'Bank', amount: 17000 },
    ],
  },
  {
    childId: 2,
    child: 'Brian Mutua',
    items: [
      { item: 'Tuition', amount: 38000 }, { item: 'Boarding', amount: 12000 },
      { item: 'Activities', amount: 2000 }, { item: 'Medical', amount: 2000 },
    ],
    payments: [
      { id: 1, date: '12 Jan 2026', ref: 'QWE124ABD', method: 'M-Pesa', amount: 30000 },
      { id: 2, date: '04 May 2026', ref: 'RTY457DEG', method: 'Bank', amount: 24000 },
    ],
  },
]

/* ---------- Staff notices ---------- */
export interface Notice { id: number; title: string; date: string; category: string; body: string }

export const noticeCategories = ['All', 'General', 'Academic', 'Finance', 'Staff']

export const noticesFull: Notice[] = [
  { id: 1, title: 'Term 3 closing date confirmed', date: '28 Nov 2026', category: 'General',
    body: 'The school closes on Friday 4 December after the final assembly. Students should clear with their dorm masters.' },
  { id: 2, title: 'Form 4 mock exams timetable released', date: '25 Nov 2026', category: 'Academic',
    body: 'The mock examination timetable is available from the exams office. Class teachers will brief all Form 4 classes.' },
  { id: 3, title: 'Parents’ meeting this Saturday', date: '20 Nov 2026', category: 'General',
    body: 'All parents are invited to the school hall at 9:00 am for the end-of-year meeting.' },
  { id: 4, title: 'Fee balances reminder', date: '18 Nov 2026', category: 'Finance',
    body: 'Parents with outstanding balances should clear them before the end of term to receive report forms.' },
  { id: 5, title: 'End-of-term staff meeting', date: '16 Nov 2026', category: 'Staff',
    body: 'All teaching and support staff are required to attend the staff meeting on Monday at 3:00 pm.' },
  { id: 6, title: 'Departmental reports due', date: '12 Nov 2026', category: 'Staff',
    body: 'Heads of department should submit end-of-term reports to the deputy principal by Friday.' },
]