import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  DocumentReference,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { StudentInfo } from "@/types/student.types";

export const StudentService = {
  // Add new student
  async addStudent(
    schoolEmail: string,
    studentData: StudentInfo
  ): Promise<DocumentReference> {
    const payload = {
      ...studentData,
      role: "student",
      schoolEmail,
      createdAt: new Date(),
    };
    return await addDoc(collection(db, schoolEmail), payload);
  },

  // Get all students for a school/college
  async getStudentList(
    schoolEmail: string,
    filters?: { department?: string; studentYear?: string; section?: string }
  ): Promise<StudentInfo[]> {
    const q = query(
      collection(db, schoolEmail),
      where("role", "==", "student")
    );

    const querySnapshot = await getDocs(q);

    let students = querySnapshot.docs.map((docSnap, index) => {
      const data = docSnap.data();
      return {
        id: index + 1,
        uid: docSnap.id,
        ...data,
      } as StudentInfo;
    });

    if (filters?.department) {
      students = students.filter((s) => s.department === filters.department);
    }
    if (filters?.studentYear) {
      students = students.filter((s) => s.studentYear === filters.studentYear);
    }
    if (filters?.section) {
      students = students.filter((s) => s.section === filters.section);
    }

    return students;
  },

  // Get single student by Document ID
  async getStudentById(
    schoolEmail: string,
    docId: string
  ): Promise<StudentInfo | null> {
    const docRef = doc(db, schoolEmail, docId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        uid: docSnap.id,
        ...docSnap.data(),
      } as StudentInfo;
    }
    return null;
  },

  // Get student by Register Number
  async getStudentByRegNo(
    schoolEmail: string,
    regNo: string
  ): Promise<StudentInfo | null> {
    const q = query(
      collection(db, schoolEmail),
      where("role", "==", "student"),
      where("regNo", "==", regNo)
    );
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const docSnap = querySnapshot.docs[0];
      return {
        uid: docSnap.id,
        ...docSnap.data(),
      } as StudentInfo;
    }
    return null;
  },

  // Update student
  async updateStudent(
    schoolEmail: string,
    docId: string,
    data: Partial<StudentInfo>
  ): Promise<void> {
    const docRef = doc(db, schoolEmail, docId);
    await updateDoc(docRef, data);
  },

  // Delete student
  async deleteStudent(schoolEmail: string, docId: string): Promise<void> {
    const docRef = doc(db, schoolEmail, docId);
    await deleteDoc(docRef);
  },
};
