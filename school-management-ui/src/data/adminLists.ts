import type { Row } from '../components/ui/ResourcePage'

export const departmentNames = ['Sciences', 'Languages', 'Mathematics', 'Humanities', 'Administration']

export const studentsData: Row[] = [
  { id: 1, adm: '4521', firstName: 'Brian', lastName: 'Otieno', email: 'brian.otieno@soliat.sc.ke', age: 14, stream: 'Form 1 East', dorm: 'Mandela House', guardian: 'James Otieno', guardianPhone: '0722 111 222' },
  { id: 2, adm: '4522', firstName: 'Kevin', lastName: 'Mutua', email: 'kevin.mutua@soliat.sc.ke', age: 15, stream: 'Form 2 West', dorm: 'Kenyatta House', guardian: 'Grace Mutua', guardianPhone: '0712 000 111' },
  { id: 3, adm: '4523', firstName: 'Dennis', lastName: 'Kiptoo', email: 'dennis.kiptoo@soliat.sc.ke', age: 14, stream: 'Form 1 East', dorm: 'Mandela House', guardian: 'Hannah Kiptoo', guardianPhone: '0733 222 333' },
  { id: 4, adm: '4524', firstName: 'Samuel', lastName: 'Wafula', email: 'samuel.wafula@soliat.sc.ke', age: 16, stream: 'Form 3 East', dorm: 'Mboya House', guardian: 'Paul Wafula', guardianPhone: '0744 333 444' },
  { id: 5, adm: '4525', firstName: 'Peter', lastName: 'Njoroge', email: 'peter.njoroge@soliat.sc.ke', age: 17, stream: 'Form 4 West', dorm: 'Odinga House', guardian: 'Mary Njoroge', guardianPhone: '0755 444 555' },
  { id: 6, adm: '4526', firstName: 'Allan', lastName: 'Kariuki', email: 'allan.kariuki@soliat.sc.ke', age: 15, stream: 'Form 2 East', dorm: 'Mboya House', guardian: 'John Kariuki', guardianPhone: '0766 555 666' },
  { id: 7, adm: '4527', firstName: 'Victor', lastName: 'Omondi', email: 'victor.omondi@soliat.sc.ke', age: 16, stream: 'Form 3 East', dorm: 'Kenyatta House', guardian: 'Ruth Omondi', guardianPhone: '0777 666 777' },
  { id: 8, adm: '4528', firstName: 'Martin', lastName: 'Cheruiyot', email: 'martin.cheruiyot@soliat.sc.ke', age: 14, stream: 'Form 1 East', dorm: 'Odinga House', guardian: 'Daniel Cheruiyot', guardianPhone: '0788 777 888' },
  { id: 9, adm: '4529', firstName: 'Joseph', lastName: 'Mwangi', email: 'joseph.mwangi@soliat.sc.ke', age: 17, stream: 'Form 4 West', dorm: 'Odinga House', guardian: 'Esther Mwangi', guardianPhone: '0799 888 999' },
  { id: 10, adm: '4530', firstName: 'Ian', lastName: 'Barasa', email: 'ian.barasa@soliat.sc.ke', age: 15, stream: 'Form 2 West', dorm: 'Mandela House', guardian: 'Peter Barasa', guardianPhone: '0710 999 000' },
]

export const teachersData: Row[] = [
  { id: 1, teacherId: 'TSC-1021', firstName: 'Peter', lastName: 'Mwangi', email: 'p.mwangi@soliat.sc.ke', phone: '0712 345 678' },
  { id: 2, teacherId: 'TSC-1034', firstName: 'Anne', lastName: 'Wanjiru', email: 'a.wanjiru@soliat.sc.ke', phone: '0722 456 789' },
  { id: 3, teacherId: 'TSC-1047', firstName: 'Samson', lastName: 'Omondi', email: 's.omondi@soliat.sc.ke', phone: '0733 567 890' },
  { id: 4, teacherId: 'TSC-1052', firstName: 'David', lastName: 'Kiprop', email: 'd.kiprop@soliat.sc.ke', phone: '0711 678 901' },
  { id: 5, teacherId: 'TSC-1063', firstName: 'Rose', lastName: 'Achieng', email: 'r.achieng@soliat.sc.ke', phone: '0745 789 012' },
]

export const staffData: Row[] = [
  { id: 1, staffId: 'ST-001', firstName: 'John', lastName: 'Kamau', email: 'j.kamau@soliat.sc.ke', position: 'Deputy Principal', department: 'Administration' },
  { id: 2, staffId: 'ST-018', firstName: 'Lucy', lastName: 'Wambui', email: 'l.wambui@soliat.sc.ke', position: 'Laboratory Technician', department: 'Sciences' },
  { id: 3, staffId: 'ST-024', firstName: 'Moses', lastName: 'Otieno', email: 'm.otieno@soliat.sc.ke', position: 'Accountant', department: 'Administration' },
  { id: 4, staffId: 'ST-031', firstName: 'Grace', lastName: 'Nyambura', email: 'g.nyambura@soliat.sc.ke', position: 'Librarian', department: 'Humanities' },
]

export const classesData: Row[] = [
  { id: 1, name: 'Form 1', totalNumberOfStudents: 340 },
  { id: 2, name: 'Form 2', totalNumberOfStudents: 318 },
  { id: 3, name: 'Form 3', totalNumberOfStudents: 296 },
  { id: 4, name: 'Form 4', totalNumberOfStudents: 294 },
]

export const departmentsData: Row[] = [
  { id: 1, departmentName: 'Sciences', description: 'Physics, Chemistry and Biology' },
  { id: 2, departmentName: 'Languages', description: 'English, Kiswahili and foreign languages' },
  { id: 3, departmentName: 'Mathematics', description: 'Mathematics and related subjects' },
  { id: 4, departmentName: 'Humanities', description: 'History, Geography and CRE' },
  { id: 5, departmentName: 'Administration', description: 'School administration and support' },
]

export const dormsData: Row[] = [
  { id: 1, name: 'Mandela House', capacity: 130, occupied: 118 },
  { id: 2, name: 'Kenyatta House', capacity: 130, occupied: 124 },
  { id: 3, name: 'Mboya House', capacity: 120, occupied: 96 },
  { id: 4, name: 'Odinga House', capacity: 120, occupied: 110 },
]