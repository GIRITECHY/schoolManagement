export interface ParentDetails {
  name: string;
  occupation: string;
  email: string;
  contactNumber: string;
}

export interface LocalGuardianDetails {
  name: string;
  contactNumber: string;
  address: string;
}

export interface CounsellingDetails {
  tneaAppNo: string;
  additionalCategories: string[];
}

export interface StudentInfo {
  id?: number | string;
  uid?: string;
  role?: string;
  schoolEmail?: string;
  barcode: string;
  regNo: string;
  emisNo: string;
  umisNo?: string;
  studentName: string;
  section: string;
  studentYear: string;
  email: string;
  dob: string;
  residentialAddress: string;
  contactNumber: string;
  gender: string;
  bloodGroup: string;
  academicYear: string;
  department: string;
  studentStatus: 'Day Scholar' | 'Hostel' | string;
  admissionType: 'Management' | 'Counselling' | string;
  father: ParentDetails;
  mother: ParentDetails;
  localGuardian?: LocalGuardianDetails;
  counsellingDetails?: CounsellingDetails;
  createdAt?: any;
}

export const initialStudentState: StudentInfo = {
  barcode: '',
  role: 'student',
  schoolEmail: '',
  regNo: '',
  emisNo: '',
  umisNo: '',
  studentName: '',
  section: '',
  studentYear: '',
  email: '',
  dob: '',
  residentialAddress: '',
  contactNumber: '',
  gender: '',
  bloodGroup: '',
  academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 4}`,
  department: '',
  studentStatus: 'Day Scholar',
  admissionType: 'Management',
  father: { name: '', occupation: '', email: '', contactNumber: '' },
  mother: { name: '', occupation: '', email: '', contactNumber: '' },
  localGuardian: { name: '', contactNumber: '', address: '' },
  counsellingDetails: { tneaAppNo: '', additionalCategories: [] },
};
