export interface LocalGuardian {
  name: string;
  contact: string;
  address: string;
}

export interface StudentFormData {
  regNo: string;
  emisNo: string;
  umisNo: string;
  studentName: string;
  section: string;
  email: string;
  dob: string;
  address: string;
  contactNumber: string;
  gender: string;
  bloodGroup: string;
  department: string;
  academicYear: string;
  year: string;
  studentStatus: 'Hostel' | 'Day Scholar';
  localGuardian: LocalGuardian;
  admissionType: 'Counselling' | 'Management';
  tneaApplicationNo: string;
  additionalCategory: string[];
  fatherName: string;
  fatherOccupation: string;
  fatherEmail: string;
  fatherContact: string;
  motherName: string;
  motherOccupation: string;
  motherEmail: string;
  motherContact: string;
}

export enum StudentStatus {
  DayScholar = 'Day Scholar',
  Hostel = 'Hostel',
}

export enum AdmissionType {
  Management = 'Management',
  Counselling = 'Counselling',
}

export interface PersonDetails {
  name: string;
  occupation: string;
  email: string;
  contactNumber: string;
}

export interface Student {
  regNo: string;
  umisNo: string;
  name: string;
  section: string;
  email: string;
  dob: string;
  address: string;
  contactNumber: string;
  gender: string;
  bloodGroup: string;
  academicYear: string;
  department: string;
  studentStatus: StudentStatus;
  admissionType: AdmissionType;
  fatherDetails: PersonDetails;
  motherDetails: PersonDetails;
}