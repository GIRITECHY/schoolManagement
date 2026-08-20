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
import { FacultyInfo } from "@/types/faculty.types";

export const FacultyService = {
  // Add new faculty member
  async addFaculty(
    schoolEmail: string,
    facultyData: FacultyInfo
  ): Promise<DocumentReference> {
    const payload = {
      ...facultyData,
      role: "faculty",
      schoolEmail,
      createdAt: new Date(),
    };
    return await addDoc(collection(db, schoolEmail), payload);
  },

  // Get all faculties for an admin
  async getFacultyList(schoolEmail: string): Promise<FacultyInfo[]> {
    const q = query(
      collection(db, schoolEmail),
      where("role", "==", "faculty")
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((docSnap, index) => {
      const data = docSnap.data();
      return {
        id: index + 1,
        uid: docSnap.id,
        facultyId: (data.facultyId ?? data.employeeId) as string,
        employeeId: data.employeeId as string,
        fullName: data.fullName as string,
        email: data.email as string,
        phone: data.phone as string,
        dob: data.dob as string,
        doj: (data.doj ?? data.dateOfJoining) as string,
        dateOfJoining: data.dateOfJoining as string,
        gender: data.gender as string,
        department: data.department as string,
        designation: data.designation as string,
        subjectsHandling: data.subjectsHandling || [],
        educationalQualifications: data.educationalQualifications || [],
        teachingExperience: data.teachingExperience as string,
        industryExperience: data.industryExperience as string,
        previousInstitutions: data.previousInstitutions as string,
        aadhaarNumber: data.aadhaarNumber as string,
        bankName: data.bankName as string,
        accountNumber: data.accountNumber as string,
        ifscCode: data.ifscCode as string,
        emergencyContactName: data.emergencyContactName as string,
        emergencyContactPhone: data.emergencyContactPhone as string,
        bloodGroup: data.bloodGroup as string,
        specialSkills: data.specialSkills || [],
      } as FacultyInfo;
    });
  },

  // Get single faculty by Document ID
  async getFacultyById(
    schoolEmail: string,
    docId: string
  ): Promise<FacultyInfo | null> {
    const docRef = doc(db, schoolEmail, docId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        uid: docSnap.id,
        ...docSnap.data(),
      } as FacultyInfo;
    }
    return null;
  },

  // Update faculty
  async updateFaculty(
    schoolEmail: string,
    docId: string,
    data: Partial<FacultyInfo>
  ): Promise<void> {
    const docRef = doc(db, schoolEmail, docId);
    await updateDoc(docRef, data);
  },

  // Delete faculty
  async deleteFaculty(schoolEmail: string, docId: string): Promise<void> {
    const docRef = doc(db, schoolEmail, docId);
    await deleteDoc(docRef);
  },
};
