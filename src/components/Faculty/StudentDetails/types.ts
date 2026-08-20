export type StudentYear = 'I' | 'II' | 'III' | 'IV';

export interface Student {
  id: number;
  registerNo: string;
  name: string;
  dob: string;
  fatherName: string;
  year: StudentYear;
  department: string;
  section: string;
}