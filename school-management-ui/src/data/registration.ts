export const classOptions = [
  { id: 1, name: 'Form 1' }, { id: 2, name: 'Form 2' },
  { id: 3, name: 'Form 3' }, { id: 4, name: 'Form 4' },
]

export interface StreamOption {
  id: number
  name: string              // "East", "West"... (the class name is added when displayed)
  classId: number
  teacher: string | null    // class teacher's full name, null if none yet
}

export const streamOptions: StreamOption[] = [
  { id: 1, name: 'East', classId: 1, teacher: 'Peter Mwangi' },
  { id: 2, name: 'West', classId: 1, teacher: 'Anne Wanjiru' },
  { id: 3, name: 'East', classId: 2, teacher: 'Samson Omondi' },
  { id: 4, name: 'West', classId: 2, teacher: 'David Kiprop' },
  { id: 5, name: 'East', classId: 3, teacher: 'Rose Achieng' },
  { id: 6, name: 'West', classId: 3, teacher: null },
  { id: 7, name: 'East', classId: 4, teacher: null },
  { id: 8, name: 'West', classId: 4, teacher: null },
]

export const parentsData = [
  { id: 1, firstName: 'Grace', lastName: 'Mutua', phoneNumber: '0712 000 111', email: 'grace.mutua@example.com', relationshipWithStudent: 'Mother' },
  { id: 2, firstName: 'James', lastName: 'Otieno', phoneNumber: '0722 111 222', email: 'james.otieno@example.com', relationshipWithStudent: 'Father' },
  { id: 3, firstName: 'Hannah', lastName: 'Kiptoo', phoneNumber: '0733 222 333', email: 'hannah.kiptoo@example.com', relationshipWithStudent: 'Guardian' },
]