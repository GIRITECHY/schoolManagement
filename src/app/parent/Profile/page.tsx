"use client";

export const dynamic = "force-dynamic";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase/firebaseconfig";
import { StudentDetailsPage } from "@/components/student/profile/profile";
import { StudentFormData } from "./types";
import { STORAGE_KEYS } from "@/constants/routes";
import "./profile.css";

const defaultStudentData: StudentFormData = {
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
  studentStatus: "Day Scholar",
  admissionType: "Management",
  tneaApplicationNo: "",
  additionalCategory: [],
  localGuardian: {
    name: "",
    contact: "",
    address: "",
  },
  fatherName: "",
  fatherOccupation: "",
  fatherEmail: "",
  fatherContact: "",
  motherName: "",
  motherOccupation: "",
  motherEmail: "",
  motherContact: "",
};

const ParentProfileContent: React.FC = () => {
  const [studentData, setStudentData] = useState<StudentFormData>(defaultStudentData);
  const [loading, setLoading] = useState<boolean>(true);
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");

  useEffect(() => {
    const fetchStudentProfile = async () => {
      const collecEmail =
        (typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEYS.STUDENT_SCHOOL_EMAIL) ||
            localStorage.getItem("studentSchoolEmail") ||
            localStorage.getItem("parentSchoolEmail")
          : "") || "admin@gmail.com";

      if (!collecEmail || !currentUID) {
        setLoading(false);
        return;
      }

      try {
        const docRef = doc(db, collecEmail, currentUID);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const raw = docSnap.data() as any;

          // Normalize additional categories (handle string or array)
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
            studentStatus: raw.studentStatus || "Day Scholar",
            admissionType: raw.admissionType || "Management",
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
            fatherName: raw.father?.name || raw.fatherName || "",
            fatherOccupation:
              raw.father?.occupation || raw.fatherOccupation || "",
            fatherEmail: raw.father?.email || raw.fatherEmail || "",
            fatherContact:
              raw.father?.contactNumber || raw.fatherContact || "",
            motherName: raw.mother?.name || raw.motherName || "",
            motherOccupation:
              raw.mother?.occupation || raw.motherOccupation || "",
            motherEmail: raw.mother?.email || raw.motherEmail || "",
            motherContact:
              raw.mother?.contactNumber || raw.motherContact || "",
          };

          setStudentData(normalized);
        }
      } catch (error) {
        console.error("Error fetching parent student profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
  }, [currentUID]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-300">Loading student profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <StudentDetailsPage data={studentData} />
    </div>
  );
};

const ParentProfilePage: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <ParentProfileContent />
    </Suspense>
  );
};

export default ParentProfilePage;
