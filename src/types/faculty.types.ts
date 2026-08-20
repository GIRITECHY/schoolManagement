export type GenderType = 'Male' | 'Female' | 'Other';

export type DesignationType =
  | 'assistant_professor'
  | 'associate_professor'
  | 'professor'
  | 'lecturer'
  | 'lab_assistant'
  | 'hod';

export interface FacultyInfo {
  id?: number | string;
  uid?: string;
  role?: string;
  schoolEmail?: string;
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  password?: string;
  phone: string;
  permanentAddress: string;
  currentAddress: string;
  department: string;
  designation: string;
  dateOfJoining: string;
  employeeId: string;
  facultyId?: string;
  doj?: string;
  subjectsHandling: string[];
  qualificationType?: string[];
  educationalQualifications: string[];
  teachingExperience: string;
  industryExperience: string;
  previousInstitutions?: string;
  aadhaarNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  bloodGroup: string;
  specialSkills: string[];
  createdAt?: any;
}

export interface FacultyFilterQuery {
  facultyId?: string;
  name?: string;
  department?: string;
}

export const initialFacultyState: FacultyInfo = {
  role: 'faculty',
  schoolEmail: '',
  fullName: '',
  dob: '',
  gender: '',
  email: '',
  password: '',
  phone: '',
  permanentAddress: '',
  currentAddress: '',
  department: '',
  designation: '',
  dateOfJoining: '',
  employeeId: '',
  subjectsHandling: [''],
  educationalQualifications: [''],
  teachingExperience: '',
  industryExperience: '',
  previousInstitutions: '',
  aadhaarNumber: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  bloodGroup: '',
  specialSkills: [''],
};
