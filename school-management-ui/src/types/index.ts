export type Role = 'admin' | 'teacher' | 'student' | 'parent' | 'staff'

export interface AuthUser {
  name: string
  email: string
  role: Role
}
export type GuardianInput =
  | { existingParentId: number }        // link a parent who is already registered (e.g. a sibling's parent)
  | {
      firstName: string
      lastName: string
      relationshipWithStudent: string
      phoneNumber: string
      email: string
      address: string
      password: string                  // temporary password for the parent's new account
    }

export interface StudentRegistration {
  firstName: string
  lastName: string
  age: number
  email: string
  password: string
  dormId: number
  streamId: number                      // the class and class teacher come from the stream
  guardians: GuardianInput[]            // at least one
}                                       // no admission number: the backend generates it