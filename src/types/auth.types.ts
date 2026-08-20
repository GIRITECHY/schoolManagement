export type UserRole = 'admin' | 'faculty' | 'student' | 'parent';

export interface AdminCredentials {
  registerId: string;
  password: string;
}

export interface FacultyCredentials {
  schoolEmail: string;
  employeeId: string;
  password: string;
}

export interface StudentCredentials {
  schoolEmail: string;
  regNo: string;
  dob: string;
}

export interface ParentCredentials {
  schoolEmail: string;
  regNo: string;
  dob: string;
}

export interface AuthSession {
  role: UserRole | null;
  isAuthenticated: boolean;
  schoolEmail: string | null;
  userId: string | null;
}
