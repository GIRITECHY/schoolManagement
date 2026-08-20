export interface Student {
  id: number;
  name: string;
  registerNumber: string;
  attendance: AttendanceRecord;
  uid: string;
  department: string;
  section:string;
  studentYear:string;
}

type AttendanceRecord = {
  [date: string]: boolean[];
};

export interface DailyStudentAttendance {
  id: number;
  name: string;
  registerNumber: string;
  attendance: boolean[];
}