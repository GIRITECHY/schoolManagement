"use client";

export const dynamic = "force-dynamic";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/utils/firebase/firebaseconfig";
import {
  StudentDetailsPage,
  StudentEnrollmentForm,
} from "@/components/ChooseStudentFaculty/StudentDetails/StudentView/components";
import { StudentFormData, StudentStatus, AdmissionType } from "./types";
import { STORAGE_KEYS } from "@/constants/routes";
import "./StudentView.css";

const initStudentData: StudentFormData = {
  role: "student",
  schoolEmail: "",
  regNo: "",
  emisNo: "",
  umisNo: "",
  studentName: "",
  section: "",
  email: "",
  dob: "",
  address: "",
  contactNumber: "",
  gender: "",
  bloodGroup: "",
  department: "",
  academicYear: "",
  year: "",
  studentStatus: StudentStatus.DayScholar,
  localGuardian: {
    name: "",
    contact: "",
    address: "",
  },
  admissionType: AdmissionType.Counselling,
  tneaApplicationNo: "",
  additionalCategory: [],
  father: {
    name: "",
    occupation: "",
    email: "",
    contactNumber: "",
  },
  mother: {
    name: "",
    occupation: "",
    email: "",
    contactNumber: "",
  },
};

const FacultyStudentViewContent: React.FC = () => {
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const mode = searchParams.get("mode");
  const [view, setView] = useState<"details" | "form">(
    mode === "edit" ? "form" : "details"
  );
  const [studentData, setStudentData] = useState<StudentFormData>(initStudentData);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (mode === "edit") {
      setView("form");
    }
  }, [mode]);

  useEffect(() => {
    const fetchStudent = async () => {
      const collecEmail =
        (typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL) ||
            localStorage.getItem("facultySchoolEmail")
          : "") || "admin@gmail.com";

      if (!currentUID) {
        setLoading(false);
        return;
      }

      try {
        const docRef = doc(db, collecEmail, currentUID);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const raw = docSnap.data() as any;

          // Normalize additional categories
          let categories: string[] = [];
          const rawCats =
            raw.counsellingDetails?.additionalCategories ||
            raw.additionalCategory ||
            raw.additionalCategories;
          if (Array.isArray(rawCats)) {
            categories = rawCats;
          } else if (typeof rawCats === "string" && rawCats.trim()) {
            categories = [rawCats];
          }

          const normalized: StudentFormData = {
            role: "student",
            schoolEmail: collecEmail,
            regNo: raw.regNo || "",
            emisNo: raw.emisNo || "",
            umisNo: raw.umisNo || "",
            studentName: raw.studentName || "",
            section: raw.section || "",
            email: raw.email || "",
            dob: raw.dob || "",
            address: raw.residentialAddress || raw.address || "",
            contactNumber: raw.contactNumber || "",
            gender: raw.gender || "",
            bloodGroup: raw.bloodGroup || "",
            department: raw.department || "",
            academicYear: raw.academicYear || "",
            year: raw.studentYear || raw.year || "",
            studentStatus: raw.studentStatus || StudentStatus.DayScholar,
            admissionType: raw.admissionType || AdmissionType.Counselling,
            tneaApplicationNo:
              raw.counsellingDetails?.tneaAppNo ||
              raw.tneaApplicationNo ||
              raw.tneaAppNo ||
              "",
            additionalCategory: categories,
            localGuardian: {
              name: raw.localGuardian?.name || "",
              contact:
                raw.localGuardian?.contactNumber ||
                raw.localGuardian?.contact ||
                "",
              address: raw.localGuardian?.address || "",
            },
            father: {
              name: raw.father?.name || raw.fatherName || "",
              occupation: raw.father?.occupation || raw.fatherOccupation || "",
              email: raw.father?.email || raw.fatherEmail || "",
              contactNumber:
                raw.father?.contactNumber || raw.fatherContact || "",
            },
            mother: {
              name: raw.mother?.name || raw.motherName || "",
              occupation: raw.mother?.occupation || raw.motherOccupation || "",
              email: raw.mother?.email || raw.motherEmail || "",
              contactNumber:
                raw.mother?.contactNumber || raw.motherContact || "",
            },
          };

          setStudentData(normalized);
        }
      } catch (error) {
        console.error("Error fetching student:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [currentUID]);

  const handleFormSubmit = async (data: StudentFormData) => {
    const collecEmail =
      (typeof window !== "undefined"
        ? localStorage.getItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL) ||
          localStorage.getItem("facultySchoolEmail")
        : "") || "admin@gmail.com";

    if (!currentUID) return;

    try {
      const itemDocRef = doc(db, collecEmail, currentUID);
      await setDoc(itemDocRef, {
        ...data,
        residentialAddress: data.address,
        studentYear: data.year,
        counsellingDetails: {
          tneaAppNo: data.tneaApplicationNo,
          additionalCategories: data.additionalCategory,
        },
      }, { merge: true });

      setStudentData(data);
      setView("details");
      alert("Student details updated successfully!");
    } catch (err: any) {
      alert("Failed to update student: " + (err.message || err));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-300">Loading student details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {view === "form" ? (
        <StudentEnrollmentForm
          initialData={studentData}
          onSubmit={handleFormSubmit}
          onCancel={() => setView("details")}
        />
      ) : (
        <StudentDetailsPage
          data={studentData}
          onEdit={() => setView("form")}
          onBack={() => window.history.back()}
        />
      )}
    </div>
  );
};

const FacultyStudentViewPage: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <FacultyStudentViewContent />
    </Suspense>
  );
};

export default FacultyStudentViewPage;
