import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  DocumentReference,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { AttendanceRecord, DayAttendanceQuery } from "@/types/attendance.types";

export const AttendanceService = {
  // Mark Attendance for a student or batch
  async markAttendance(
    schoolEmail: string,
    record: AttendanceRecord
  ): Promise<DocumentReference> {
    const payload = {
      ...record,
      timestamp: new Date(),
    };
    return await addDoc(
      collection(db, `${schoolEmail}_attendance`),
      payload
    );
  },

  // Fetch Attendance by day & class criteria
  async getDayAttendance(
    queryData: DayAttendanceQuery
  ): Promise<AttendanceRecord[]> {
    const q = query(
      collection(db, `${queryData.schoolEmail}_attendance`),
      where("date", "==", queryData.date),
      where("department", "==", queryData.department),
      where("studentYear", "==", queryData.studentYear),
      where("section", "==", queryData.section)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as AttendanceRecord[];
  },

  // Fetch student's attendance history
  async getStudentAttendanceHistory(
    schoolEmail: string,
    regNo: string
  ): Promise<AttendanceRecord[]> {
    const q = query(
      collection(db, `${schoolEmail}_attendance`),
      where("regNo", "==", regNo)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as AttendanceRecord[];
  },
};
