export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other',
}

export interface FacultyInfo {
  role:string;
  schoolEmail: string;
  // Basic Information
  fullName: string;
  dob: string;
  gender: Gender | '';
  email: string;
  password: string;

  // Contact Details
  phone: string;
  permanentAddress: string;
  currentAddress: string;

  // Professional Information
  department: string;
  designation: string;
  dateOfJoining: string;
  employeeId: string;
  subjectsHandling: string[];

  // Qualification & Experience
  educationalQualifications: string[];
  teachingExperience: string;
  industryExperience: string;
  previousInstitutions: string;

  // Identity Proofs
  aadhaarNumber: string;

  // Bank Account Details
  bankName: string;
  accountNumber: string;
  ifscCode: string;

  // Other Optional Details
  emergencyContactName: string;
  emergencyContactPhone: string;
  bloodGroup: string;
  specialSkills: string[];
}
export const initialFormState: FacultyInfo = {
  role: '',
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