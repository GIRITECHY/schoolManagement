export type AttendanceStatus = 'Present' | 'Absent' | 'On Duty' | 'Late';

export interface AttendanceRecord {
  id?: string;
  studentId: string;
  studentName: string;
  regNo: string;
  department: string;
  studentYear: string;
  section: string;
  date: string;
  status: AttendanceStatus;
  markedBy?: string;
  timestamp?: any;
}

export interface DayAttendanceQuery {
  schoolEmail: string;
  department: string;
  studentYear: string;
  section: string;
  date: string;
}

export interface MonthWiseAttendance {
  month: string;
  workingDays: number;
  presentDays: number;
  absentDays: number;
  percentage: number;
}
