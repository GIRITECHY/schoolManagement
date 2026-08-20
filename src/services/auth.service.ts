import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  UserCredential,
} from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "@/config/firebase";
import { FacultyInfo } from "@/types/faculty.types";
import { StudentInfo } from "@/types/student.types";
import { STORAGE_KEYS } from "@/constants/routes";

export const AuthService = {
  // Admin Login / Sign-up
  async loginAdmin(email: string, pass: string): Promise<UserCredential> {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.ADMIN_LOGGED_IN, "true");
    }
    return cred;
  },

  async signUpAdmin(email: string, pass: string): Promise<UserCredential> {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.ADMIN_LOGGED_IN, "true");
    }
    return cred;
  },

  // Faculty Login
  async loginFaculty(
    schoolEmail: string,
    employeeId: string,
    passwordEntered: string
  ): Promise<FacultyInfo | null> {
    const collectionRef = collection(db, schoolEmail);
    const q = query(collectionRef, where("employeeId", "==", employeeId));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error("Account not found");
    }

    const docSnapshot = querySnapshot.docs[0];
    const facultyInfo = docSnapshot.data() as FacultyInfo;
    facultyInfo.uid = docSnapshot.id;

    if (facultyInfo.password !== passwordEntered) {
      throw new Error("Wrong Password");
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.FACULTY_LOGIN, "true");
      localStorage.setItem(STORAGE_KEYS.FACULTY_ID, employeeId);
      localStorage.setItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL, schoolEmail);
    }

    return facultyInfo;
  },

  // Student Login
  async loginStudent(
    schoolEmail: string,
    regNo: string,
    dobEntered: string
  ): Promise<StudentInfo | null> {
    const collectionRef = collection(db, schoolEmail);
    const q = query(collectionRef, where("regNo", "==", regNo));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error("Account not found");
    }

    const docSnapshot = querySnapshot.docs[0];
    const studentInfo = docSnapshot.data() as StudentInfo;
    studentInfo.uid = docSnapshot.id;

    if (studentInfo.dob !== dobEntered) {
      throw new Error("Wrong Password / Date of Birth");
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.STUDENT_LOGIN, "true");
      localStorage.setItem(STORAGE_KEYS.STUDENT_ID, regNo);
      localStorage.setItem(STORAGE_KEYS.STUDENT_SCHOOL_EMAIL, schoolEmail);
    }

    return studentInfo;
  },

  // Parent Login
  async loginParent(
    schoolEmail: string,
    regNo: string,
    dobEntered: string
  ): Promise<StudentInfo | null> {
    const collectionRef = collection(db, schoolEmail);
    const q = query(collectionRef, where("regNo", "==", regNo));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error("Account not found");
    }

    const docSnapshot = querySnapshot.docs[0];
    const studentInfo = docSnapshot.data() as StudentInfo;
    studentInfo.uid = docSnapshot.id;

    if (studentInfo.dob !== dobEntered) {
      throw new Error("Wrong Password / Date of Birth");
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.PARENT_LOGIN, "true");
      localStorage.setItem(STORAGE_KEYS.PARENT_ID, regNo);
      localStorage.setItem(STORAGE_KEYS.PARENT_SCHOOL_EMAIL, schoolEmail);
    }

    return studentInfo;
  },

  // Logout
  async logout(): Promise<void> {
    await signOut(auth);
    if (typeof window !== "undefined") {
      localStorage.clear();
    }
  },
};
