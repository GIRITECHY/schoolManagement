export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other',
}

export interface FacultyInfo {
  // Basic Information
  fullName: string;
  dob: string;
  gender: Gender | '';

  // Contact Details
  phone: string;
  email: string;
  permanentAddress: string;
  currentAddress: string;

  // Professional Information
  department: string;
  designation: string;
  dateOfJoining: string;
  employeeId: string;
  subjectsHandling: string;

  // Qualification & Experience
  qualificationType: string;
  educationalQualifications: string;
  teachingExperience: string;
  industryExperience: string;
  previousInstitutions: string;

  // Identity Proofs
  aadhaarNumber: string;
  panNumber: string;

  // Bank Account Details
  bankName: string;
  accountNumber: string;
  ifscCode: string;

  // Other Optional Details
  emergencyContactName: string;
  emergencyContactPhone: string;
  bloodGroup: string;
  specialSkills: string;
}
