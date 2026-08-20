// Represents attendance for a single day, broken down by period.
// The first 5 booleans are for the morning session, the next 3 are for the afternoon.
export type DayAttendance = boolean[];

export interface Student {
  id: string; // Reg.No
  name: string;
  attendance: { [date: string]: DayAttendance }; // e.g. { '2024-09-14': [true, true, ...] }
  department: string;
  section:string;
  studentYear:string;
}
