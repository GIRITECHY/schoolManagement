export interface StudentInfo {
  role:string;
  schoolEmail: string;
  studentName: string;
  dob: string;
  regNo: string;
  uid:string;
}
export const initialFormState: StudentInfo = {
  role: '',
  schoolEmail: '',
  studentName: '',
  dob: '',
  regNo:'',
  uid:'',
};